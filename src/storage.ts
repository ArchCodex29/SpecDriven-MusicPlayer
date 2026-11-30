export const SERVER_URL_STORAGE_KEY = 'small-music-player.serverUrl';
export const VOLUME_STORAGE_KEY = 'small-music-player.volume';
export const DEFAULT_VOLUME = 0.8;

export interface KeyValueStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export function loadServerUrl(storage: KeyValueStorage = window.localStorage): string | null {
  return storage.getItem(SERVER_URL_STORAGE_KEY);
}

export function saveServerUrl(
  serverUrl: string,
  storage: KeyValueStorage = window.localStorage
): void {
  storage.setItem(SERVER_URL_STORAGE_KEY, serverUrl);
}

export function loadVolume(storage: KeyValueStorage = window.localStorage): number {
  const saved = storage.getItem(VOLUME_STORAGE_KEY);
  if (saved === null) {
    return DEFAULT_VOLUME;
  }
  const volume = Number(saved);
  return Number.isFinite(volume) && volume >= 0 && volume <= 1 ? volume : DEFAULT_VOLUME;
}

export function saveVolume(
  volume: number,
  storage: KeyValueStorage = window.localStorage
): void {
  if (!Number.isFinite(volume) || volume < 0 || volume > 1) {
    throw new RangeError('Volume must be between 0 and 1.');
  }
  storage.setItem(VOLUME_STORAGE_KEY, String(volume));
}

export function normalizeServerUrl(input: string): string {
  let url: URL;
  try {
    url = new URL(input.trim());
  } catch {
    throw new Error('Enter a valid HTTPS server URL.');
  }

  if (
    url.protocol !== 'https:' ||
    url.username ||
    url.password ||
    url.search ||
    url.hash
  ) {
    throw new Error('Use an HTTPS server URL without credentials, query parameters, or a fragment.');
  }

  return url.href.endsWith('/') ? url.href : `${url.href}/`;
}
