import 'react-native';
import {render, fireEvent} from '@testing-library/react-native';
import * as React from 'react';
import {App} from '../src/App';

describe('App', () => {
  it('renders the home screen with the .NETFLIX tile', () => {
    const screen = render(<App />);
    expect(screen.getByTestId('home-screen')).toBeTruthy();
    expect(screen.getByTestId('app-netflix')).toBeTruthy();
    expect(screen.getByText('NETFLIX')).toBeTruthy();
  });

  it('opens the netflix screen when the tile is pressed', () => {
    const screen = render(<App />);
    fireEvent.press(screen.getByTestId('app-netflix'));
    expect(screen.getByTestId('netflix-screen')).toBeTruthy();
  });
});
