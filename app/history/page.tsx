'use client';

import { useState } from 'react';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { Trash2 } from 'lucide-react';
import { ImageUpload } from '@/components/image-upload';
import Image from 'next/image';

interface HistoryEntry {
  id: string;
  title: string;
  content: string;
  imageUrl: string;
  year: string;
  createdAt: string;
}

export default function HistoryPage() {
  const [history, setHistory] = useLocalStorage<HistoryEntry[]>('gallery-history', []);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState<Partial<HistoryEntry>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.content || !formData.year) return;

    const newEntry: HistoryEntry = {
      id: Date.now().toString(),
      title: formData.title,
      content: formData.content,
      year: formData.year,
      imageUrl: formData.imageUrl || '',
      createdAt: new Date().toISOString(),
    };

    // Sort history by year descending
    const newHistory = [...history, newEntry].sort((a, b) => parseInt(b.year) - parseInt(a.year));
    setHistory(newHistory);
    setIsAdding(false);
    setFormData({});
  };

  const handleDelete = (id: string) => {
    setHistory(history.filter((a) => a.id !== id));
  };

  return (
    <div>
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-2xl font-semibold leading-6 text-zinc-900">History</h1>
          <p className="mt-2 text-sm text-zinc-700">
            Manage the historical timeline of the gallery.
          </p>
        </div>
        <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
          <button
            type="button"
            onClick={() => setIsAdding(true)}
            className="block rounded-md bg-black px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-zinc-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            Add entry
          </button>
        </div>
      </div>

      {isAdding && (
        <div className="mt-8 rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-medium text-zinc-900">Add New History Entry</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
              <div className="sm:col-span-2">
                <label htmlFor="year" className="block text-sm font-medium leading-6 text-zinc-900">
                  Year
                </label>
                <div className="mt-2">
                  <input
                    type="number"
                    name="year"
                    id="year"
                    required
                    placeholder="e.g. 1995"
                    value={formData.year || ''}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    className="block w-full rounded-md border-0 py-1.5 text-zinc-900 shadow-sm ring-1 ring-inset ring-zinc-300 placeholder:text-zinc-400 focus:ring-2 focus:ring-inset focus:ring-black sm:text-sm sm:leading-6"
                  />
                </div>
              </div>

              <div className="sm:col-span-4">
                <label htmlFor="title" className="block text-sm font-medium leading-6 text-zinc-900">
                  Title
                </label>
                <div className="mt-2">
                  <input
                    type="text"
                    name="title"
                    id="title"
                    required
                    value={formData.title || ''}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="block w-full rounded-md border-0 py-1.5 text-zinc-900 shadow-sm ring-1 ring-inset ring-zinc-300 placeholder:text-zinc-400 focus:ring-2 focus:ring-inset focus:ring-black sm:text-sm sm:leading-6"
                  />
                </div>
              </div>

              <div className="col-span-full">
                <label htmlFor="content" className="block text-sm font-medium leading-6 text-zinc-900">
                  Content
                </label>
                <div className="mt-2">
                  <textarea
                    id="content"
                    name="content"
                    rows={4}
                    required
                    value={formData.content || ''}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    className="block w-full rounded-md border-0 py-1.5 text-zinc-900 shadow-sm ring-1 ring-inset ring-zinc-300 placeholder:text-zinc-400 focus:ring-2 focus:ring-inset focus:ring-black sm:text-sm sm:leading-6"
                  />
                </div>
              </div>

              <div className="col-span-full">
                <label className="block text-sm font-medium leading-6 text-zinc-900 mb-2">
                  Image (Optional)
                </label>
                <ImageUpload
                  value={formData.imageUrl || ''}
                  onChange={(url) => setFormData({ ...formData, imageUrl: url })}
                />
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-x-6">
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="text-sm font-semibold leading-6 text-zinc-900"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-md bg-black px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-zinc-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="mt-8 flow-root">
        <ul role="list" className="-mb-8">
          {history.map((entry, entryIdx) => (
            <li key={entry.id}>
              <div className="relative pb-8">
                {entryIdx !== history.length - 1 ? (
                  <span className="absolute left-5 top-5 -ml-px h-full w-0.5 bg-zinc-200" aria-hidden="true" />
                ) : null}
                <div className="relative flex items-start space-x-3">
                  <div className="relative">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 ring-8 ring-white">
                      <span className="text-sm font-bold text-zinc-900">{entry.year}</span>
                    </div>
                  </div>
                  <div className="min-w-0 flex-1 py-1.5">
                    <div className="text-sm text-zinc-500">
                      <div className="flex justify-between items-start">
                        <h3 className="text-lg font-medium text-zinc-900">{entry.title}</h3>
                        <button
                          onClick={() => handleDelete(entry.id)}
                          className="text-red-600 hover:text-red-900 p-1"
                        >
                          <Trash2 className="h-4 w-4" />
                          <span className="sr-only">Delete</span>
                        </button>
                      </div>
                      <p className="mt-2 text-base text-zinc-600">{entry.content}</p>
                      {entry.imageUrl && (
                        <div className="mt-4 relative h-48 w-full max-w-lg overflow-hidden rounded-lg bg-zinc-100">
                          <Image src={entry.imageUrl} alt="" fill className="object-cover" unoptimized />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
        {history.length === 0 && (
          <div className="py-10 text-center text-sm text-zinc-500">
            No history entries found. Click &quot;Add entry&quot; to get started.
          </div>
        )}
      </div>
    </div>
  );
}
