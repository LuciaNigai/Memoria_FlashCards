export interface ApiDeckResponse {
  id: string;
  userId: string;
  name: string;
  accessLevel: string;
  path: string;
  childDecks?: ApiDeckResponse[];
  createdAt?: string;
  updatedAt?: string;
}

export interface DeckNode {
  id: string;
  name: string;
  path: string;
  accessLevel: string;
  cardCount: number;
  children?: DeckNode[];
}

export function mapApiDeckToNode(deck: ApiDeckResponse): DeckNode {
  return {
    id: deck.id,
    name: deck.name,
    path: deck.path,
    accessLevel: deck.accessLevel,
    cardCount: 0,
    children: (deck.childDecks ?? []).map(mapApiDeckToNode),
  };
}

export function findDeckById(
  nodes: DeckNode[],
  targetId: string,
): DeckNode | null {
  for (const node of nodes) {
    if (node.id === targetId) return node;
    if (node.children && node.children.length > 0) {
      const found = findDeckById(node.children, targetId);
      if (found) return found;
    }
  }
  return null;
}

export function getExpandableDeckIds(nodes: DeckNode[]): string[] {
  const ids: string[] = [];

  for (const node of nodes) {
    if (node.children && node.children.length > 0) {
      ids.push(node.id);
      ids.push(...getExpandableDeckIds(node.children));
    }
  }

  return ids;
}
