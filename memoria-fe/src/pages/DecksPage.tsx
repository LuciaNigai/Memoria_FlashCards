import { useEffect, useState } from 'react';
import { fetchUserDecks } from '../api/decks';
import { DeckTreeNode } from '../components/DeckTreeNode';
import {
  type DeckNode,
  findDeckById,
  getExpandableDeckIds,
} from '../types/deck';

interface DecksPageProps {
  userId: string;
}

export function DecksPage({ userId }: DecksPageProps) {
  const [decks, setDecks] = useState<DeckNode[]>([]);
  const [isLoadingDecks, setIsLoadingDecks] = useState<boolean>(true);
  const [decksError, setDecksError] = useState<string | null>(null);
  const [selectedDeckId, setSelectedDeckId] = useState<string>('');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const controller = new AbortController();

    async function loadDecks() {
      setIsLoadingDecks(true);
      setDecksError(null);

      try {
        const mapped = await fetchUserDecks(userId, controller.signal);
        setDecks(mapped);
        if (mapped.length > 0) {
          setSelectedDeckId((prev) => prev || mapped[0].id);
        }
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setDecksError((err as Error).message || 'Error loading decks');
        }
      } finally {
        setIsLoadingDecks(false);
      }
    }

    loadDecks();
    return () => controller.abort();
  }, [userId]);

  const handleToggleExpand = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !(prev[id] ?? false),
    }));
  };

  const expandableDeckIds = getExpandableDeckIds(decks);
  const hasAnyExpanded = expandableDeckIds.some((id) =>
    Boolean(expandedIds[id]),
  );

  const handleToggleExpandAll = () => {
    if (hasAnyExpanded) {
      setExpandedIds({});
    } else {
      const allExpanded: Record<string, boolean> = {};
      for (const id of expandableDeckIds) {
        allExpanded[id] = true;
      }
      setExpandedIds(allExpanded);
    }
  };

  const selectedDeck = selectedDeckId
    ? findDeckById(decks, selectedDeckId)
    : null;

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-slate-900">Decks</h1>
        <p className="mt-1 text-sm text-slate-500">
          Nested deck hierarchy matching your parent/child deck tree.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Explorer Tree */}
        <aside className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs lg:col-span-5">
          <div className="mb-3 flex items-center justify-between px-2">
            <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Deck Explorer
            </span>
            {expandableDeckIds.length > 0 && (
              <button
                type="button"
                onClick={handleToggleExpandAll}
                className="text-xs text-slate-500 hover:text-slate-800"
              >
                {hasAnyExpanded ? 'Collapse all' : 'Expand all'}
              </button>
            )}
          </div>

          {isLoadingDecks && (
            <p className="px-2 py-4 text-sm text-slate-500">Loading decks...</p>
          )}

          {!isLoadingDecks && decksError && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">
              {decksError}
            </div>
          )}

          {!isLoadingDecks && !decksError && decks.length === 0 && (
            <p className="px-2 py-4 text-sm text-slate-500">No decks found.</p>
          )}

          {!isLoadingDecks && !decksError && decks.length > 0 && (
            <div className="space-y-0.5">
              {decks.map((deck) => (
                <DeckTreeNode
                  key={deck.id}
                  node={deck}
                  depth={0}
                  selectedId={selectedDeckId}
                  expandedIds={expandedIds}
                  onSelect={setSelectedDeckId}
                  onToggleExpand={handleToggleExpand}
                />
              ))}
            </div>
          )}
        </aside>

        {/* Right Preview Pane */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
          <div className="flex items-start justify-between border-b border-slate-100 pb-4">
            <div>
              <div className="flex items-center gap-2">
                {selectedDeck ? (
                  <nav
                    aria-label="Deck path"
                    className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500"
                  >
                    {selectedDeck.path
                      .split('::')
                      .map((segment, index, parts) => {
                        const isLast = index === parts.length - 1;
                        return (
                          <span
                            key={`${segment}-${index}`}
                            className="flex items-center gap-1.5"
                          >
                            {index > 0 && (
                              <span className="text-slate-300">/</span>
                            )}
                            <span
                              className={
                                isLast ? 'text-indigo-600' : 'text-slate-500'
                              }
                            >
                              {segment}
                            </span>
                          </span>
                        );
                      })}
                  </nav>
                ) : (
                  <span className="text-xs font-medium text-slate-400">
                    No deck selected
                  </span>
                )}

                {selectedDeck && (
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                    {selectedDeck.accessLevel}
                  </span>
                )}
              </div>

              <h2 className="mt-1.5 text-xl font-semibold text-slate-900">
                {selectedDeck?.name ?? 'Deck Overview'}
              </h2>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                disabled={!selectedDeck}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                + Sub-deck
              </button>
              <button
                type="button"
                disabled={!selectedDeck}
                className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-40"
              >
                Study Deck
              </button>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            {[1, 2, 3].map((row) => (
              <div
                key={row}
                className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/70 px-4 py-3"
              >
                <div>
                  <p className="text-sm font-medium text-slate-800">
                    Sample card #{row}
                  </p>
                  <p className="text-xs text-slate-500">
                    Front / back field preview placeholder
                  </p>
                </div>
                <span className="rounded bg-white px-2 py-1 text-xs text-slate-500 ring-1 ring-slate-200">
                  Basic
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
