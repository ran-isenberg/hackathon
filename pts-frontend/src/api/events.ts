import {DEVICE_ID, EVENTS_URL, PROFILE} from '../config';

export interface WatchEvent {
  show: string;
  season: number;
  episode: number;
}

export interface EventResponse {
  event_id: string;
  overlay: unknown;
}

// Report "started watching" to the backend. Never throws; resolves null on failure.
export const postWatchEvent = async (
  e: WatchEvent,
  timeoutMs = 8000,
): Promise<EventResponse | null> => {
  const controller =
    typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = setTimeout(() => controller?.abort(), timeoutMs);
  try {
    const res = await fetch(EVENTS_URL, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        device_id: DEVICE_ID,
        profile: PROFILE,
        app: 'prime_video',
        show: e.show,
        season: e.season,
        episode: e.episode,
        ts: new Date().toISOString(),
      }),
      signal: controller?.signal,
    });
    if (!res.ok) {
      console.log(`[events] HTTP ${res.status}`);
      return null;
    }
    const json = (await res.json()) as EventResponse;
    console.log(`[events] ok event_id=${json.event_id}`);
    return json;
  } catch (err) {
    console.log(`[events] failed: ${String(err)}`);
    return null;
  } finally {
    clearTimeout(timer);
  }
};
