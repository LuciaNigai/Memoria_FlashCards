export interface ApiTagResponse {
  id: string;
  userId?: string;
  name: string;
  color: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface TagItem {
  id: string;
  name: string;
  color: string;
  cardCount: number;
}

export function mapApiTagToItem(tag: ApiTagResponse): TagItem {
  return {
    id: tag.id,
    name: tag.name,
    color: tag.color,
    cardCount: 0,
  };
}
