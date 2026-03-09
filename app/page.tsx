'use client';

import { useLocalStorage } from '@/hooks/use-local-storage';
import { ImageIcon, Newspaper, BookOpen } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const [artworks] = useLocalStorage('gallery-artworks', []);
  const [news] = useLocalStorage('gallery-news', []);
  const [history] = useLocalStorage('gallery-history', []);

  const stats = [
    { name: 'Total Artworks', stat: artworks.length, icon: ImageIcon, href: '/gallery' },
    { name: 'News Articles', stat: news.length, icon: Newspaper, href: '/news' },
    { name: 'History Entries', stat: history.length, icon: BookOpen, href: '/history' },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold leading-7 text-zinc-900 sm:truncate sm:text-3xl sm:tracking-tight">
        Dashboard
      </h2>
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((item) => (
          <div
            key={item.name}
            className="relative overflow-hidden rounded-lg bg-white px-4 pb-12 pt-5 shadow sm:px-6 sm:pt-6"
          >
            <dt>
              <div className="absolute rounded-md bg-black p-3">
                <item.icon className="h-6 w-6 text-white" aria-hidden="true" />
              </div>
              <p className="ml-16 truncate text-sm font-medium text-zinc-500">{item.name}</p>
            </dt>
            <dd className="ml-16 flex items-baseline pb-6 sm:pb-7">
              <p className="text-2xl font-semibold text-zinc-900">{item.stat}</p>
              <div className="absolute inset-x-0 bottom-0 bg-zinc-50 px-4 py-4 sm:px-6">
                <div className="text-sm">
                  <Link href={item.href} className="font-medium text-black hover:text-zinc-600">
                    View all<span className="sr-only"> {item.name}</span>
                  </Link>
                </div>
              </div>
            </dd>
          </div>
        ))}
      </div>
    </div>
  );
}
