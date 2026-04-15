"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAuthorizedPhotoUrl = exports.respondToRevealRequest = exports.requestRevealAccess = exports.onOriginalPhotoUploaded = exports.onMessageCreated = exports.onInterestCreated = void 0;
const app_1 = require("firebase-admin/app");
const firestore_1 = require("firebase-admin/firestore");
const storage_1 = require("firebase-admin/storage");
const firebase_functions_1 = require("firebase-functions");
const firestore_2 = require("firebase-functions/v2/firestore");
const https_1 = require("firebase-functions/v2/https");
const storage_2 = require("firebase-functions/v2/storage");
const fs = __importStar(require("node:fs/promises"));
const os = __importStar(require("node:os"));
const path = __importStar(require("node:path"));
const sharp_1 = __importDefault(require("sharp"));
const utils_1 = require("./shared/utils");
(0, app_1.initializeApp)();
const db = (0, firestore_1.getFirestore)();
const storage = (0, storage_1.getStorage)();
const assertAuthenticated = (uid) => {
    if (!uid) {
        throw new https_1.HttpsError('unauthenticated', 'Authentication is required.');
    }
    return uid;
};
exports.onInterestCreated = (0, firestore_2.onDocumentCreated)('interests/{interestId}', async (event) => {
    const interest = event.data?.data();
    if (!interest || interest.type !== 'interest') {
        return;
    }
    const matchId = (0, utils_1.createMatchId)(interest.fromUid, interest.toUid);
    const reciprocalId = `interest_${interest.toUid}_${interest.fromUid}`;
    const reciprocalRef = db.collection('interests').doc(reciprocalId);
    const matchRef = db.collection('matches').doc(matchId);
    await db.runTransaction(async (transaction) => {
        const reciprocalSnap = await transaction.get(reciprocalRef);
        const matchSnap = await transaction.get(matchRef);
        if (!reciprocalSnap.exists || matchSnap.exists) {
            return;
        }
        transaction.set(matchRef, {
            id: matchId,
            userIds: [interest.fromUid, interest.toUid].sort(),
            createdAt: firestore_1.FieldValue.serverTimestamp(),
            updatedAt: firestore_1.FieldValue.serverTimestamp(),
            status: 'active',
            reveal: {
                approvedViewers: [],
            },
        });
    });
});
exports.onMessageCreated = (0, firestore_2.onDocumentCreated)('matches/{matchId}/messages/{messageId}', async (event) => {
    const message = event.data?.data();
    const matchId = event.params.matchId;
    if (!message?.text) {
        return;
    }
    await db.collection('matches').doc(matchId).set({
        updatedAt: firestore_1.FieldValue.serverTimestamp(),
        lastMessageAt: firestore_1.FieldValue.serverTimestamp(),
        lastMessagePreview: (0, utils_1.trimPreview)(message.text),
    }, { merge: true });
});
exports.onOriginalPhotoUploaded = (0, storage_2.onObjectFinalized)(async (event) => {
    const objectPath = event.data.name;
    if (!objectPath) {
        return;
    }
    const match = objectPath.match(/^users\/([^/]+)\/original\/([^/.]+)\.[a-zA-Z0-9]+$/);
    if (!match) {
        return;
    }
    const [, uid, photoId] = match;
    const bucket = storage.bucket(event.data.bucket);
    const tempInput = path.join(os.tmpdir(), `${photoId}-source`);
    const tempOutput = path.join(os.tmpdir(), `${photoId}-blurred.jpg`);
    const blurredPath = `users/${uid}/blurred/${photoId}.jpg`;
    await bucket.file(objectPath).download({ destination: tempInput });
    await (0, sharp_1.default)(tempInput).resize({ width: 640 }).blur(14).jpeg({ quality: 78 }).toFile(tempOutput);
    await bucket.upload(tempOutput, {
        destination: blurredPath,
        metadata: {
            contentType: 'image/jpeg',
            cacheControl: 'private,max-age=300',
        },
    });
    const profileRef = db.collection('profiles').doc(uid);
    const profileSnap = await profileRef.get();
    if (profileSnap.exists) {
        const profile = profileSnap.data();
        const nextAssets = profile.photoAssets?.map((asset) => asset.id === photoId ? { ...asset, blurredPath } : asset) ?? [];
        await profileRef.set({
            photoAssets: nextAssets,
            updatedAt: firestore_1.FieldValue.serverTimestamp(),
        }, { merge: true });
    }
    await Promise.allSettled([fs.unlink(tempInput), fs.unlink(tempOutput)]);
});
exports.requestRevealAccess = (0, https_1.onCall)(async (request) => {
    const requesterUid = assertAuthenticated(request.auth?.uid);
    const matchId = request.data.matchId;
    if (!matchId) {
        throw new https_1.HttpsError('invalid-argument', 'matchId is required.');
    }
    const matchRef = db.collection('matches').doc(matchId);
    const matchSnap = await matchRef.get();
    if (!matchSnap.exists) {
        throw new https_1.HttpsError('not-found', 'Match not found.');
    }
    const match = matchSnap.data();
    if (!match.userIds.includes(requesterUid)) {
        throw new https_1.HttpsError('permission-denied', 'You are not part of this match.');
    }
    if (match.reveal?.approvedViewers?.includes(requesterUid)) {
        return { requestId: `${matchId}_${requesterUid}` };
    }
    const targetUid = match.userIds.find((uid) => uid !== requesterUid);
    if (!targetUid) {
        throw new https_1.HttpsError('failed-precondition', 'Match participants are invalid.');
    }
    const requestId = `${matchId}_${requesterUid}`;
    await db.collection('revealRequests').doc(requestId).set({
        id: requestId,
        matchId,
        requesterUid,
        targetUid,
        status: 'pending',
        createdAt: firestore_1.FieldValue.serverTimestamp(),
        updatedAt: firestore_1.FieldValue.serverTimestamp(),
    }, { merge: true });
    return { requestId };
});
exports.respondToRevealRequest = (0, https_1.onCall)(async (request) => {
    const actorUid = assertAuthenticated(request.auth?.uid);
    const requestId = request.data.requestId;
    const decision = request.data.decision;
    if (!requestId || !decision) {
        throw new https_1.HttpsError('invalid-argument', 'requestId and decision are required.');
    }
    const revealRef = db.collection('revealRequests').doc(requestId);
    const revealSnap = await revealRef.get();
    if (!revealSnap.exists) {
        throw new https_1.HttpsError('not-found', 'Reveal request not found.');
    }
    const revealRequest = revealSnap.data();
    if (revealRequest.targetUid !== actorUid) {
        throw new https_1.HttpsError('permission-denied', 'Only the target user can respond.');
    }
    await db.runTransaction(async (transaction) => {
        const matchRef = db.collection('matches').doc(revealRequest.matchId);
        const matchSnap = await transaction.get(matchRef);
        if (!matchSnap.exists) {
            throw new https_1.HttpsError('not-found', 'Match not found.');
        }
        transaction.set(revealRef, {
            status: decision,
            updatedAt: firestore_1.FieldValue.serverTimestamp(),
        }, { merge: true });
        if (decision === 'approved') {
            transaction.set(matchRef, {
                reveal: {
                    approvedViewers: firestore_1.FieldValue.arrayUnion(revealRequest.requesterUid),
                },
                updatedAt: firestore_1.FieldValue.serverTimestamp(),
            }, { merge: true });
        }
    });
    return { ok: true };
});
exports.getAuthorizedPhotoUrl = (0, https_1.onCall)(async (request) => {
    const viewerUid = assertAuthenticated(request.auth?.uid);
    const ownerUid = request.data.ownerUid;
    const photoPath = request.data.photoPath;
    if (!ownerUid || !photoPath) {
        throw new https_1.HttpsError('invalid-argument', 'ownerUid and photoPath are required.');
    }
    if (!photoPath.startsWith(`users/${ownerUid}/original/`)) {
        throw new https_1.HttpsError('permission-denied', 'Photo path is invalid.');
    }
    if (viewerUid !== ownerUid) {
        const matchId = (0, utils_1.createMatchId)(viewerUid, ownerUid);
        const matchSnap = await db.collection('matches').doc(matchId).get();
        if (!matchSnap.exists) {
            throw new https_1.HttpsError('permission-denied', 'No match exists for this photo.');
        }
        const match = matchSnap.data();
        if (!match.reveal?.approvedViewers?.includes(viewerUid)) {
            throw new https_1.HttpsError('permission-denied', 'Reveal has not been approved.');
        }
    }
    const [url] = await storage.bucket().file(photoPath).getSignedUrl({
        action: 'read',
        expires: Date.now() + 15 * 60 * 1000,
    });
    firebase_functions_1.logger.info('Generated photo URL', { ownerUid, viewerUid });
    return { url };
});
