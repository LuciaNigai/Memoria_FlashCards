import {
  type ApiTagResponse,
  mapApiTagToItem,
  type TagItem,
} from '../types/tag';

export interface CreateTagPayload {
  name: string;
  color: string;
}

export async function fetchUserTags(
  userId: string,
  signal?: AbortSignal,
): Promise<TagItem[]> {
  const baseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8082';

  const response = await fetch(`${baseUrl}/api/data/users/${userId}/tags`, {
    signal,
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch tags (${response.status})`);
  }

  const data: ApiTagResponse[] = await response.json();
  return data.map(mapApiTagToItem);
}

export async function createUserTag(
  userId: string,
  payload: CreateTagPayload,
): Promise<TagItem> {
  const baseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8082';

  const response = await fetch(`${baseUrl}/api/data/tags/${userId}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Failed to create tag (${response.status})`);
  }

  const data: ApiTagResponse = await response.json();
  return mapApiTagToItem(data);
}
