import { fireEvent, render, waitFor } from '@testing-library/react-native';

import { ChatComposer } from '@/src/components/chat/chat-composer';

describe('ChatComposer', () => {
  it('sends trimmed messages and clears the field', async () => {
    const onSend = jest.fn();
    const { getByPlaceholderText, getByText } = render(<ChatComposer onSend={onSend} />);

    fireEvent.changeText(getByPlaceholderText('Send a message...'), '  hello there  ');
    fireEvent.press(getByText('Send'));

    await waitFor(() => expect(onSend).toHaveBeenCalledWith('hello there'));
    expect(getByPlaceholderText('Send a message...').props.value).toBe('');
  });
});
