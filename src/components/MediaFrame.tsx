import { useState } from 'react';
import { motion } from 'motion/react';
import { Image as ImageIcon, Play } from 'lucide-react';
import { MediaAspect } from '../types/greenland';

interface MediaFrameProps {
  src: string;
  alt: string;
  aspectRatio?: MediaAspect;
  imagePosition?: 'top' | 'center';
  figureLabel?: string;
  caption?: string;
  isVideoThumb?: boolean;
  onClick?: () => void;
  className?: string;
}

export function MediaFrame({
  src,
  alt,
  aspectRatio = '4:3',
  imagePosition = 'center',
  figureLabel,
  caption,
  isVideoThumb = false,
  onClick,
  className = '',
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  const isPortrait = aspectRatio === '3:4' || aspectRatio === '9:16';

  const ratioClass =
    aspectRatio === '16:9'
      ? 'aspect-video'
      : aspectRatio === '3:4'
        ? 'aspect-[3/4]'
        : aspectRatio === '9:16'
          ? 'aspect-[9/16]'
          : 'aspect-[4/3]';

  const posClass = imagePosition === 'top' ? 'object-top' : 'object-center';

  const content = (
    <div
      className={`relative overflow-hidden rounded-xl border border-[#E5DDD0] bg-gradient-to-br from-[#F6F0E6] to-[#EAE3D5] ${ratioClass} ${
        isPortrait ? 'mx-auto w-full max-w-[420px]' : 'w-full'
      } ${onClick ? 'cursor-pointer group' : ''} ${className}`}
    >
      {!hasError ? (
        <>
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={`h-full w-full object-cover ${posClass} transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]`}
          />
          {isVideoThumb && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-gradient-to-t from-[#082916]/45 via-black/15 to-transparent transition-colors duration-300 group-hover:from-[#082916]/55">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#FDFBF7] to-[#FDE68A] text-[#0F4C29] shadow-lg transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110">
                <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
              </div>
            </div>
          )}
          {onClick && !isVideoThumb && (
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B3B20]/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          )}
        </>
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-[#5C564E]">
          <ImageIcon className="h-6 w-6 text-[#0F4C29]" aria-hidden="true" />
          <p className="text-sm">{alt}</p>
        </div>
      )}
    </div>
  );

  return (
    <figure className="flex flex-col">
      {onClick ? (
        <motion.button
          type="button"
          whileTap={{ scale: 0.99 }}
          onClick={onClick}
          className="w-full text-left focus-visible:outline-2 focus-visible:outline-[#0F4C29]"
          aria-label={`Agrandir : ${alt}`}
        >
          {content}
        </motion.button>
      ) : (
        content
      )}
      {(figureLabel || caption) && (
        <figcaption className="mt-2.5 flex flex-wrap items-baseline justify-center gap-x-2 text-xs leading-relaxed text-[#5C564E]">
          {figureLabel && (
            <span className="font-medium text-[#0F4C29] tabular-nums">{figureLabel}</span>
          )}
          {figureLabel && caption && <span aria-hidden="true">·</span>}
          {caption && <span className="font-serif italic text-sm text-[#4A453E]">{caption}</span>}
        </figcaption>
      )}
    </figure>
  );
}
