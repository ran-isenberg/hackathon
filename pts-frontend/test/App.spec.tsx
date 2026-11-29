import 'react-native';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import * as React from 'react';
import {App} from '../src/App';

describe('App', () => {
  it('renders the home screen with the .NETFLIX tile', () => {
    const screen = render(<App />);
    expect(screen.getByTestId('home-screen')).toBeTruthy();
    expect(screen.getByTestId('app-netflix')).toBeTruthy();
    expect(screen.getByText('NETFLIX')).toBeTruthy();
  });

  it('opens fake Prime Video (episodes) when the prime tile is pressed', async () => {
    const screen = render(<App />);
    fireEvent.press(screen.getByTestId('app-prime'));
    await waitFor(() =>
      expect(screen.getByTestId('prime-screen')).toBeTruthy(),
    );
    expect(screen.getByText('7 episodes')).toBeTruthy();
  });
});
