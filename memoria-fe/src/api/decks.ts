import {
  type ApiDeckResponse,
  type DeckNode,
  mapApiDeckToNode,
} from '../types/deck';

export async function fetchUserDecks(
  userId: string,
  signal?: AbortSignal,
): Promise<DeckNode[]> {
  const baseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8082';

  const response = await fetch(`${baseUrl}/api/data/users/${userId}/decks`, {
    signal,
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch decks (${response.status})`);
  }

  const data: ApiDeckResponse[] = await response.json();
  return data.map(mapApiDeckToNode);
}
