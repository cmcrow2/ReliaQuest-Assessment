import React from 'react';
import { render, screen, waitFor } from 'src/test-utils';
import App from './App';

jest.mock('../README.md', () => ({
  text: jest.fn().mockResolvedValue('hello world'),
}));

test('renders home page', async () => {
  render(<App />);

  await waitFor(() => expect(screen.getByTestId('MockReactMarkdown')).toBeInTheDocument());
});
