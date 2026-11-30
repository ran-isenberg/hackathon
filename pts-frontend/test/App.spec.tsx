import 'react-native';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import * as React from 'react';
import {App} from '../src/App';

jest.mock('@amazon-devices/react-native-w3cmedia', () => {
  const React = require('react');
  const {View} = require('react-native');
  class VideoPlayer {
    autoplay = false;
    src = '';
    initialize = jest.fn().mockResolvedValue(undefined);
    deinitialize = jest.fn().mockResolvedValue(undefined);
    pause = jest.fn();
    addEventListener = jest.fn();
  }
  return {VideoPlayer, KeplerVideoView: () => React.createElement(View)};
});

beforeEach(() => {
  (globalThis as any).fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({event_id: 'x', overlay: null}),
  });
});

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

describe('Prime detail', () => {
  it('opens the series page from episode 1', async () => {
    const screen = render(<App />);
    fireEvent.press(screen.getByTestId('app-prime'));
    await waitFor(() =>
      expect(screen.getByTestId('prime-screen')).toBeTruthy(),
    );
    fireEvent.press(screen.getByTestId('episode-e1'));
    await waitFor(() =>
      expect(screen.getByTestId('prime-detail-screen')).toBeTruthy(),
    );
  });
});

describe('Player', () => {
  it('opens the blank player page from Play S1 E1', async () => {
    const screen = render(<App />);
    fireEvent.press(screen.getByTestId('app-prime'));
    await waitFor(() =>
      expect(screen.getByTestId('prime-screen')).toBeTruthy(),
    );
    fireEvent.press(screen.getByTestId('episode-e1'));
    await waitFor(() =>
      expect(screen.getByTestId('prime-detail-screen')).toBeTruthy(),
    );
    fireEvent.press(screen.getByTestId('detail-play'));
    await waitFor(() =>
      expect(screen.getByTestId('player-screen')).toBeTruthy(),
    );
  });
});

describe('postWatchEvent', () => {
  it('POSTs the expected JSON body', async () => {
    const {postWatchEvent} = require('../src/api/events');
    const fetchMock = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({event_id: 'abc', overlay: null}),
    });
    (globalThis as any).fetch = fetchMock;
    const out = await postWatchEvent({
      show: 'Downton Abbey',
      season: 1,
      episode: 1,
    });
    expect(out).toEqual({event_id: 'abc', overlay: null});
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toContain('/events');
    expect(init.method).toBe('POST');
    const body = JSON.parse(init.body);
    expect(body).toMatchObject({
      device_id: 'firestick-living-room',
      profile: 'Family',
      app: 'prime_video',
      show: 'Downton Abbey',
      season: 1,
      episode: 1,
    });
  });
});
