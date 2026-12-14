'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { isDynamicImageSrc } from '@/lib/cms-merge';
import { Upload, RotateCcw, Trash2, Loader2, Image as ImageIcon, Film } from 'lucide-react';

export function isVideoSrc(src?: string): boolean {
  if (!src) return false;
  return /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(src);
}

interface ImageUploadControlProps {
  label: string;
  currentSrc: string;
  folder: 'work' | 'team' | 'reviews' | 'blog' | 'construction' | 'design' | 'general';
  onChange: (url: string, mediaType?: 'image' | 'video') => void;
  onReset?: () => void;
  onRemove?: () => void;
  aspectClass?: string;
  helperText?: string;
  allowVideo?: boolean;
}

export default function ImageUploadControl({
  label,
  currentSrc,
  folder,
  onChange,
  onReset,
  onRemove,
  aspectClass = 'aspect-[16/10]',
  helperText,
  allowVideo = false,
}: ImageUploadControlProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const handleFile = async (file: File) => {
    setError(null);
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('folder', folder);

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Upload failed');
      }
      onChange(data.url, data.mediaType);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload media');
    } finally {
      setUploading(false);
    }
  };

  const showingVideo = isVideoSrc(currentSrc);

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#2E1A0E]">
          {label}
        </span>
        <div className="flex items-center gap-1.5">
          {onReset && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-[#E5DFDA] text-[#2E1A0E] hover:bg-[#DFC9BC] transition-colors"
              title="Reset to default"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          )}
          {onRemove && (
            <button
              type="button"
              onClick={onRemove}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-red-50 text-red-700 hover:bg-red-100 transition-colors"
              title="Remove"
            >
              <Trash2 className="w-3 h-3" />
              <span>Remove</span>
            </button>
          )}
        </div>
      </div>

      {/* Preview & Drop Zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          const dropped = e.dataTransfer.files?.[0];
          if (dropped) void handleFile(dropped);
        }}
        className={`relative ${aspectClass} w-full rounded-2xl overflow-hidden border-2 transition-all bg-[#E5DFDA]/50 ${
          dragOver ? 'border-[#B8654F] bg-[#DFC9BC]/30' : 'border-[#2E1A0E]/12'
        }`}
      >
        {currentSrc ? (
          showingVideo ? (
            <video
              src={currentSrc}
              controls
              muted
              playsInline
              className="w-full h-full object-cover bg-black"
            />
          ) : (
            <Image
              src={currentSrc}
              alt={label}
              fill
              sizes="400px"
              className="object-cover"
              unoptimized={isDynamicImageSrc(currentSrc)}
            />
          )
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-bronze-readable/70 gap-1.5 p-4 text-center">
            {allowVideo ? (
              <Film className="w-7 h-7 opacity-60" />
            ) : (
              <ImageIcon className="w-7 h-7 opacity-60" />
            )}
            <span className="text-xs">
              {allowVideo ? 'No photo or video uploaded yet' : 'No image uploaded yet'}
            </span>
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/75 via-black/40 to-transparent flex items-center justify-between gap-2 pointer-events-none">
          <button
            type="button"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
            className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold tracking-wider uppercase bg-white text-[#2E1A0E] hover:bg-[#DFC9BC] transition-colors shadow-sm disabled:opacity-60"
          >
            {uploading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Uploading...</span>
              </>
            ) : (
              <>
                <Upload className="w-3.5 h-3.5 text-[#8F3D2A]" />
                <span>
                  {currentSrc
                    ? allowVideo
                      ? 'Change Photo / Video'
                      : 'Change Image'
                    : allowVideo
                      ? 'Upload Photo / Video'
                      : 'Upload Image'}
                </span>
              </>
            )}
          </button>

          <span className="text-[10px] text-white/80 hidden sm:inline">
            {allowVideo ? 'JPG, PNG, WebP, MP4, WebM' : 'or drop file here'}
          </span>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept={
            allowVideo
              ? 'image/jpeg,image/png,image/webp,image/avif,image/gif,video/mp4,video/webm,video/quicktime,video/x-m4v'
              : 'image/jpeg,image/png,image/webp,image/avif,image/gif'
          }
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              void handleFile(file);
              e.target.value = '';
            }
          }}
        />
      </div>

      {/* Direct URL field */}
      <input
        type="text"
        value={currentSrc}
        onChange={(e) => onChange(e.target.value, isVideoSrc(e.target.value) ? 'video' : 'image')}
        placeholder={allowVideo ? '/api/uploads/... (image or video URL)' : '/images/... or upload a real photo'}
        aria-label={`${label} URL`}
        className="w-full px-3 py-1.5 rounded-xl bg-[#FAF8F5] border border-[#2E1A0E]/12 text-[11px] text-[#2B2B2B] focus:outline-none focus:border-[#B8654F]"
      />

      {helperText && <p className="text-[11px] text-bronze-readable">{helperText}</p>}
      {error && <p className="text-[11px] text-red-700 font-medium">{error}</p>}
    </div>
  );
}
