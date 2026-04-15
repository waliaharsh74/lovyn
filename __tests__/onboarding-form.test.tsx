import { fireEvent, render, waitFor } from '@testing-library/react-native';

import { OnboardingForm } from '@/src/components/forms/onboarding-form';

describe('OnboardingForm', () => {
  it('submits structured onboarding answers', async () => {
    const onSubmit = jest.fn();
    const { getByText, getByPlaceholderText } = render(<OnboardingForm onSubmit={onSubmit} />);

    fireEvent.press(getByText('Intentional partnership'));
    fireEvent.press(getByText('Private long-term partnership'));
    fireEvent.changeText(
      getByPlaceholderText('Describe the emotional steadiness, openness, and care you hope to build.'),
      'I need calm communication, transparency, and a partnership that feels emotionally safe.'
    );
    fireEvent.changeText(
      getByPlaceholderText('Describe pace of life, routines, independence, and shared expectations.'),
      'A steady home life, mutual independence, and clarity around public versus private expectations.'
    );
    fireEvent.press(getByText('Very private'));
    fireEvent.press(getByText('Open to children'));
    fireEvent.press(getByText('Open to relocation'));
    fireEvent.changeText(
      getByPlaceholderText('e.g. secrecy from family, relocation pressure, children mismatch'),
      'dishonesty, pressure'
    );
    fireEvent.press(getByText('Save onboarding'));

    await waitFor(() =>
      expect(onSubmit).toHaveBeenCalledWith({
        arrangementType: 'Private long-term partnership',
        childrenPreference: 'Open to children',
        dealBreakers: 'dishonesty, pressure',
        emotional:
          'I need calm communication, transparency, and a partnership that feels emotionally safe.',
        familyVisibility: 'Very private',
        lifestyle:
          'A steady home life, mutual independence, and clarity around public versus private expectations.',
        lookingFor: 'Intentional partnership',
        relocationPreference: 'Open to relocation',
      })
    );
  });
});
