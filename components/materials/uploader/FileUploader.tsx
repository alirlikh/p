'use client';

import { useState, useRef, ChangeEvent } from 'react';
import Button from '@/components/materials/form/Button';

const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

interface FileUploaderProps {
  onUploadSuccess: (url: string) => void;
  folder?: string;
}

export default function FileUploader({ onUploadSuccess, folder = 'uploads' }: FileUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setError(null);

    if (!file.type.startsWith('image/')) {
      setError('Only image files are allowed');
      return;
    }
    if (file.size > MAX_SIZE_BYTES) {
      setError('Image must be smaller than 5MB');
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setPreview((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return objectUrl;
    });

    setUploading(true);
    try {
      const response = await fetch(`/api/upload?folder=${folder}`, {
        method: 'POST',
        body: file,
        headers: { 'Content-Type': file.type },
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.error || 'Upload failed');
      }

      const blob = await response.json();
      onUploadSuccess(blob.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload file');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      {preview && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={preview}
          alt="Selected image preview"
          className="h-24 w-24 object-cover rounded-lg border border-gray-700"
        />
      )}
      <input
        type="file"
        ref={inputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml,image/avif,.jpg,.jpeg,.png,.webp,.gif,.svg,.avif"
      />
      <Button onClick={() => inputRef.current?.click()} isLoading={uploading}>
        {uploading ? 'Uploading...' : 'Upload Image'}
      </Button>
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
}
