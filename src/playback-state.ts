import type { Track } from './subsonic';

export type PlaybackStatus = 'loading' | 'playing' | 'paused' | 'error' | 'ended';

export interface PlaybackState {
  tracks: Track[];
  currentIndex: number;
  playbackOrder: number[];
  repeat: boolean;
  shuffle: boolean;
  status: PlaybackStatus;
  volume: number;
  error?: string;
}

export function createPlaybackQueue(tracks: Track[], volume = 0.8): PlaybackState | null {
  if (tracks.length === 0) {
    return null;
  }
  return {
    tracks: [...tracks],
    currentIndex: 0,
    playbackOrder: tracks.map((_, index) => index),
    repeat: false,
    shuffle: false,
    status: 'paused',
    volume
  };
}

export function nextTrack(state: PlaybackState): PlaybackState {
  const position = state.playbackOrder.indexOf(state.currentIndex);
  const nextPosition = position + 1;
  if (nextPosition < state.playbackOrder.length) {
    return {
      ...state,
      currentIndex: state.playbackOrder[nextPosition],
      status: 'loading',
      error: undefined
    };
  }
  if (state.repeat) {
    return {
      ...state,
      currentIndex: state.playbackOrder[0],
      status: 'loading',
      error: undefined
    };
  }
  return state;
}

export function previousTrack(state: PlaybackState): PlaybackState {
  const position = state.playbackOrder.indexOf(state.currentIndex);
  if (position > 0) {
    return {
      ...state,
      currentIndex: state.playbackOrder[position - 1],
      status: 'loading',
      error: undefined
    };
  }
  if (state.repeat) {
    return {
      ...state,
      currentIndex: state.playbackOrder[state.playbackOrder.length - 1],
      status: 'loading',
      error: undefined
    };
  }
  return state;
}

export function advanceAfterTrackEnd(state: PlaybackState): PlaybackState {
  const position = state.playbackOrder.indexOf(state.currentIndex);
  const nextPosition = position + 1;
  if (nextPosition < state.playbackOrder.length) {
    return {
      ...state,
      currentIndex: state.playbackOrder[nextPosition],
      status: 'loading',
      error: undefined
    };
  }
  if (state.repeat) {
    return {
      ...state,
      currentIndex: state.playbackOrder[0],
      status: 'loading',
      error: undefined
    };
  }
  return { ...state, status: 'ended', error: undefined };
}

export function setRepeatMode(state: PlaybackState, repeat: boolean): PlaybackState {
  return { ...state, repeat };
}

export function setShuffleMode(
  state: PlaybackState,
  shuffle: boolean,
  random: () => number = Math.random
): PlaybackState {
  if (shuffle === state.shuffle) {
    return state;
  }

  if (!shuffle) {
    const playbackOrder = state.tracks.map((_, index) => index);
    const position = state.playbackOrder.indexOf(state.currentIndex);
    return {
      ...state,
      currentIndex: playbackOrder[position],
      shuffle: false,
      playbackOrder
    };
  }

  const playbackOrder = state.tracks.map((_, index) => index);
  for (let index = playbackOrder.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [playbackOrder[index], playbackOrder[swapIndex]] = [playbackOrder[swapIndex], playbackOrder[index]];
  }

  const position = state.playbackOrder.indexOf(state.currentIndex);

  return {
    ...state,
    currentIndex: playbackOrder[position],
    shuffle: true,
    playbackOrder,
    error: undefined
  };
}

export function setPlaybackStatus(
  state: PlaybackState,
  status: PlaybackStatus,
  error?: string
): PlaybackState {
  return { ...state, status, error };
}

export function setPlaybackVolume(state: PlaybackState, volume: number): PlaybackState {
  if (!Number.isFinite(volume) || volume < 0 || volume > 1) {
    throw new RangeError('Volume must be between 0 and 1.');
  }
  return { ...state, volume };
}
