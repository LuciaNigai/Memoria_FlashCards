import { useEffect, useState } from 'react';
import {
  type CreateTagPayload,
  createUserTag,
  fetchUserTags,
} from '../api/tags';
import { CreateTagModal } from '../components/CreateTagModal';
import type { TagItem } from '../types/tag';

interface TagsPageProps {
  userId: string;
  isCreateModalOpen: boolean;
  onCloseCreateModal: () => void;
}

export function TagsPage({
  userId,
  isCreateModalOpen,
  onCloseCreateModal,
}: TagsPageProps) {
  const [tags, setTags] = useState<TagItem[]>([]);
  const [isLoadingTags, setIsLoadingTags] = useState<boolean>(true);
  const [tagsError, setTagsError] = useState<string | null>(null);

  const [isCreatingTag, setIsCreatingTag] = useState<boolean>(false);
  const [createTagError, setCreateTagError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadTags() {
      setIsLoadingTags(true);
      setTagsError(null);

      try {
        const items = await fetchUserTags(userId, controller.signal);
        setTags(items);
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setTagsError((err as Error).message || 'Error loading tags');
        }
      } finally {
        setIsLoadingTags(false);
      }
    }

    loadTags();
    return () => controller.abort();
  }, [userId]);

  const handleCreateTag = async (payload: CreateTagPayload) => {
    setIsCreatingTag(true);
    setCreateTagError(null);

    try {
      const created = await createUserTag(userId, payload);
      setTags((prev) => [...prev, created]);
      onCloseCreateModal();
    } catch (err) {
      setCreateTagError((err as Error).message || 'Failed to create tag');
    } finally {
      setIsCreatingTag(false);
    }
  };

  const handleCloseModal = () => {
    if (isCreatingTag) return;
    setCreateTagError(null);
    onCloseCreateModal();
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-slate-900">Tags</h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage colored labels used to categorize and filter cards.
        </p>
      </div>

      {isLoadingTags && (
        <p className="py-4 text-sm text-slate-500">Loading tags...</p>
      )}

      {!isLoadingTags && tagsError && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">
          {tagsError}
        </div>
      )}

      {!isLoadingTags && !tagsError && tags.length === 0 && (
        <p className="py-4 text-sm text-slate-500">No tags found.</p>
      )}

      {!isLoadingTags && !tagsError && tags.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tags.map((tag) => (
            <div
              key={tag.id}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition hover:border-slate-300"
            >
              <div className="flex items-center gap-3">
                <span
                  className="h-4 w-4 shrink-0 rounded-full ring-2 ring-slate-100"
                  style={{ backgroundColor: tag.color }}
                />
                <div>
                  <span
                    className="inline-flex items-center rounded-md px-2.5 py-0.5 text-sm font-medium"
                    style={{
                      backgroundColor: `${tag.color}18`,
                      color: tag.color,
                    }}
                  >
                    #{tag.name}
                  </span>
                  <p className="mt-1 font-mono text-xs text-slate-400">
                    {tag.color}
                  </p>
                </div>
              </div>

              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                {tag.cardCount} cards
              </span>
            </div>
          ))}
        </div>
      )}

      <CreateTagModal
        isOpen={isCreateModalOpen}
        isSubmitting={isCreatingTag}
        error={createTagError}
        onClose={handleCloseModal}
        onSubmit={handleCreateTag}
      />
    </div>
  );
}
