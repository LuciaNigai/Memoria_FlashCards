import { useState } from 'react';
import { DecksPage } from './pages/DecksPage';
import { TagsPage } from './pages/TagsPage';

type NavTab = 'decks' | 'notes' | 'templates' | 'tags' | 'profile';
type CreatableTab = Exclude<NavTab, 'profile'>;

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('decks');
  const [isCreateTagModalOpen, setIsCreateTagModalOpen] = useState(false);

  const userId =
    import.meta.env.VITE_USER_ID ?? '4b737cfd-d7f0-4089-a370-1dbf11474224';

  const navItems: { id: CreatableTab; label: string }[] = [
    { id: 'decks', label: 'Decks' },
    { id: 'notes', label: 'Notes' },
    { id: 'templates', label: 'Templates' },
    { id: 'tags', label: 'Tags' },
  ];

  const createButtonLabel: Record<CreatableTab, string> = {
    decks: '+ New Deck',
    notes: '+ New Note',
    templates: '+ New Template',
    tags: '+ New Tag',
  };

  const handleCreateClick = () => {
    if (activeTab === 'tags') {
      setIsCreateTagModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-8">
            <span className="text-lg font-semibold tracking-tight text-indigo-600">
              Memoria
            </span>

            <nav className="flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-indigo-50 text-indigo-600'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            {activeTab !== 'profile' && (
              <button
                type="button"
                onClick={handleCreateClick}
                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition hover:bg-indigo-700"
              >
                {createButtonLabel[activeTab]}
              </button>
            )}

            <button
              type="button"
              onClick={() => setActiveTab('profile')}
              title="User Profile"
              aria-label="User Profile"
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${
                activeTab === 'profile'
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-600 ring-2 ring-indigo-100'
                  : 'border-slate-200 bg-slate-100 text-slate-600 hover:border-slate-300 hover:bg-slate-200/70 hover:text-slate-900'
              }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                className="h-5 w-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        {activeTab === 'decks' && <DecksPage userId={userId} />}

        {(activeTab === 'notes' || activeTab === 'templates') && (
          <div>
            <div className="mb-6">
              <h1 className="text-2xl font-semibold capitalize text-slate-900">
                {activeTab}
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                {activeTab === 'notes'
                  ? 'Browse and edit your card notes and tags.'
                  : 'Define field structures and card layouts.'}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                    {activeTab.slice(0, -1)} #{item}
                  </span>
                  <h2 className="mt-3 font-medium text-slate-900">
                    Sample {activeTab.slice(0, -1)} title
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Visual placeholder before connecting to Spring Boot.
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'tags' && (
          <TagsPage
            userId={userId}
            isCreateModalOpen={isCreateTagModalOpen}
            onCloseCreateModal={() => setIsCreateTagModalOpen(false)}
          />
        )}

        {activeTab === 'profile' && (
          <div className="mx-auto max-w-2xl">
            <div className="mb-6">
              <h1 className="text-2xl font-semibold text-slate-900">Profile</h1>
              <p className="mt-1 text-sm text-slate-500">
                Account details and basic preferences.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex items-center gap-4 border-b border-slate-100 pb-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-50 text-lg font-semibold text-indigo-600">
                  L
                </div>
                <div>
                  <h2 className="text-base font-semibold text-slate-900">
                    lucia
                  </h2>
                  <p className="text-xs text-slate-500">User ID: {userId}</p>
                </div>
              </div>

              <dl className="mt-6 space-y-4 text-sm">
                <div className="flex justify-between">
                  <dt className="text-slate-500">Username</dt>
                  <dd className="font-medium text-slate-900">lucia</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">Member since</dt>
                  <dd className="font-medium text-slate-900">Dec 2026</dd>
                </div>
              </dl>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
