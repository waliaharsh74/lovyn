"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.trimPreview = exports.createMatchId = void 0;
const createMatchId = (uidA, uidB) => [uidA, uidB].sort().join('_');
exports.createMatchId = createMatchId;
const trimPreview = (text, maxLength = 80) => text.length <= maxLength ? text : `${text.slice(0, maxLength).trimEnd()}...`;
exports.trimPreview = trimPreview;
