import { fireEvent, render, waitFor } from '@testing-library/react-native';

import { SignUpForm } from '@/src/components/forms/sign-up-form';

describe('SignUpForm', () => {
  it('shows validation messages for invalid input', async () => {
    const onSubmit = jest.fn();
    const { getByText, getByPlaceholderText, findByText } = render(<SignUpForm onSubmit={onSubmit} />);

    fireEvent.changeText(getByPlaceholderText('name@example.com'), 'not-an-email');
    fireEvent.changeText(getByPlaceholderText('At least 8 characters'), 'short');
    fireEvent.press(getByText('Create account'));

    expect(await findByText('Enter a valid email address.')).toBeTruthy();
    expect(await findByText('Password must be at least 8 characters.')).toBeTruthy();
    await waitFor(() => expect(onSubmit).not.toHaveBeenCalled());
  });
});
