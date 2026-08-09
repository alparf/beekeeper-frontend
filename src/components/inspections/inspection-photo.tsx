'use client';

import { CameraOff, ExternalLink } from 'lucide-react';
import { useState } from 'react';

interface InspectionPhotoProps {
  photoUrl: string | null | undefined;
  compact?: boolean; // ← добавляем
}

export function InspectionPhoto({ photoUrl, compact = false }: InspectionPhotoProps) {
  const [error, setError] = useState(false);

  if (!photoUrl) {
    if (compact) return null;
    return (
      <div className="w-full h-40 rounded-lg bg-gray-100 flex flex-col items-center justify-center text-gray-400">
        <CameraOff className="h-8 w-8 mb-1" />
        <span className="text-sm">Нет фото</span>
      </div>
    );
  }

  // Компактный режим — только ссылка
  if (compact) {
    return (
      <a
        href={photoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 text-xs text-blue-600 hover:underline flex-shrink-0"
        title="Открыть фото"
      >
        <ExternalLink className="h-3.5 w-3.5" />
        <span>Фото</span>
      </a>
    );
  }

  // Полноразмерный режим — миниатюра (если возможно)
  const isGooglePhotosPage = photoUrl.includes('photos.google.com/share') || photoUrl.includes('photos.google.com/photo');
  if (isGooglePhotosPage) return null;

  return (
    <div 
      className="mt-2 relative w-full h-32 rounded-lg overflow-hidden bg-gray-100 cursor-pointer"
      onClick={() => window.open(photoUrl, '_blank')}
    >
      {!error ? (
        <img
          src={photoUrl}
          alt="Фото осмотра"
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-200"
          loading="lazy"
          referrerPolicy="no-referrer"
          crossOrigin="anonymous"
          onError={() => setError(true)}
          onLoad={() => console.log('✅ Фото загружено:', photoUrl)}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center text-gray-400">
          <ExternalLink className="h-6 w-6 mb-1" />
          <span className="text-xs">Открыть фото</span>
        </div>
      )}
    </div>
  );
}