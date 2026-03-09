'use client';

import { useState, useRef } from 'react';
import { UploadCloud, X } from 'lucide-react';
import Image from 'next/image';

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
}

export function ImageUpload({ value, onChange }: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      onChange(url);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file);
      onChange(url);
    }
  };

  if (value) {
    return (
      <div className="relative h-64 w-full overflow-hidden rounded-lg border border-zinc-200">
        <Image
          src={value}
          alt="Uploaded image"
          fill
          className="object-cover"
          unoptimized
        />
        <button
          type="button"
          onClick={() => onChange('')}
          className="absolute right-2 top-2 rounded-full bg-black/50 p-1 text-white hover:bg-black/70"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
    );
  }

  return (
    <div
      className={`relative flex h-64 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed transition-colors ${
        isDragging ? 'border-black bg-zinc-50' : 'border-zinc-300 hover:border-zinc-400'
      }`}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current?.click()}
    >
      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept="image/*"
        onChange={handleFileChange}
      />
      <UploadCloud className="mb-4 h-10 w-10 text-zinc-400" />
      <p className="mb-2 text-sm font-semibold text-zinc-900">Click to upload or drag and drop</p>
      <p className="text-xs text-zinc-500">SVG, PNG, JPG or GIF (max. 800x400px)</p>
    </div>
  );
}
