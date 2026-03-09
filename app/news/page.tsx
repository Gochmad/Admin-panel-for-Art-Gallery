'use client';

import { useState } from 'react';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { Trash2 } from 'lucide-react';
import { ImageUpload } from '@/components/image-upload';
import Image from 'next/image';

interface NewsArticle {
  id: string;
  title: string;
  content: string;
  imageUrl: string;
  createdAt: string;
}

export default function NewsPage() {
  const [news, setNews] = useLocalStorage<NewsArticle[]>('gallery-news', []);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState<Partial<NewsArticle>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.content) return;

    const newArticle: NewsArticle = {
      id: Date.now().toString(),
      title: formData.title,
      content: formData.content,
      imageUrl: formData.imageUrl || '',
      createdAt: new Date().toISOString(),
    };

    setNews([...news, newArticle]);
    setIsAdding(false);
    setFormData({});
  };

  const handleDelete = (id: string) => {
    setNews(news.filter((a) => a.id !== id));
  };

  return (
    <div>
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-2xl font-semibold leading-6 text-zinc-900">News</h1>
          <p className="mt-2 text-sm text-zinc-700">
            Manage news articles and announcements for the gallery.
          </p>
        </div>
        <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
          <button
            type="button"
            onClick={() => setIsAdding(true)}
            className="block rounded-md bg-black px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-zinc-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            Add article
          </button>
        </div>
      </div>

      {isAdding && (
        <div className="mt-8 rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-medium text-zinc-900">Add New Article</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
              <div className="col-span-full">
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
                    rows={6}
                    required
                    value={formData.content || ''}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    className="block w-full rounded-md border-0 py-1.5 text-zinc-900 shadow-sm ring-1 ring-inset ring-zinc-300 placeholder:text-zinc-400 focus:ring-2 focus:ring-inset focus:ring-black sm:text-sm sm:leading-6"
                  />
                </div>
              </div>

              <div className="col-span-full">
                <label className="block text-sm font-medium leading-6 text-zinc-900 mb-2">
                  Cover Image (Optional)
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

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {news.map((article) => (
          <div key={article.id} className="flex flex-col overflow-hidden rounded-lg shadow-lg border border-zinc-200 bg-white">
            <div className="flex-shrink-0 relative h-48 w-full bg-zinc-100">
              {article.imageUrl ? (
                <Image className="object-cover" src={article.imageUrl} alt="" fill unoptimized />
              ) : (
                <div className="flex h-full items-center justify-center text-zinc-400">No image</div>
              )}
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div className="flex-1">
                <p className="text-sm font-medium text-zinc-500">
                  {new Date(article.createdAt).toLocaleDateString()}
                </p>
                <div className="mt-2 block">
                  <p className="text-xl font-semibold text-zinc-900">{article.title}</p>
                  <p className="mt-3 text-base text-zinc-500 line-clamp-3">{article.content}</p>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-end">
                <button
                  onClick={() => handleDelete(article.id)}
                  className="text-red-600 hover:text-red-900 p-2"
                >
                  <Trash2 className="h-5 w-5" />
                  <span className="sr-only">Delete</span>
                </button>
              </div>
            </div>
          </div>
        ))}
        {news.length === 0 && (
          <div className="col-span-full py-10 text-center text-sm text-zinc-500">
            No news articles found. Click &quot;Add article&quot; to get started.
          </div>
        )}
      </div>
    </div>
  );
}
