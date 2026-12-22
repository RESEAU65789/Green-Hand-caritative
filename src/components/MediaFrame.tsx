import { useState } from 'react';
import { motion } from 'motion/react';
import { Image as ImageIcon, Maximize2, Play } from 'lucide-react';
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
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`gh-photo-sheen relative overflow-hidden rounded-xl border border-[#D5E1D8] bg-gradient-to-br from-[#EAF4ED] via-[#F6F5EE] to-[#EDE8DB] shadow-[0_8px_28px_-14px_rgba(11,58,32,0.22)] transition-[border-color,box-shadow] duration-500 ${ratioClass} ${
        isPortrait ? 'mx-auto w-full max-w-[420px]' : 'w-full'
      } ${
        onClick
          ? 'cursor-pointer group hover:border-[#1B7A43]/60 hover:shadow-[0_18px_38px_-16px_rgba(11,58,32,0.34)]'
          : 'group'
      } ${className}`}
    >
      {!hasError ? (
        <>
          <motion.img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            initial={{ scale: 1.07 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className={`h-full w-full object-cover ${posClass} transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]`}
          />

          {/* Subtle emerald bottom gradient tint on hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#062112]/48 via-[#0B3A20]/8 to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100"
          />

          {/* Delicate top-edge Green Hand color accent on hover */}
          <div
            aria-hidden="true"
            className="gh-accent-line pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
          />

          {isVideoThumb && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-gradient-to-t from-[#062112]/52 via-black/15 to-transparent transition-colors duration-300 group-hover:from-[#062112]/62">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#FCFBF7] via-[#FEF3C7] to-[#F6D57A] text-[#0B3A20] shadow-xl ring-4 ring-white/20 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110">
                <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
              </div>
            </div>
          )}

          {onClick && !isVideoThumb && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 right-3 flex h-9 w-9 translate-y-1.5 items-center justify-center rounded-full bg-[#062112]/72 text-[#F6D57A] opacity-0 backdrop-blur-xs transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100"
            >
              <Maximize2 className="h-4 w-4" />
            </div>
          )}
        </>
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-[#4B5A4F]">
          <ImageIcon className="h-6 w-6 text-[#1B7A43]" aria-hidden="true" />
          <p className="text-sm">{alt}</p>
        </div>
      )}
    </motion.div>
  );

  return (
    <figure className="flex flex-col">
      {onClick ? (
        <motion.button
          type="button"
          whileTap={{ scale: 0.99 }}
          onClick={onClick}
          className="w-full text-left focus-visible:outline-2 focus-visible:outline-[#1B7A43]"
          aria-label={`Agrandir : ${alt}`}
        >
          {content}
        </motion.button>
      ) : (
        content
      )}
      {(figureLabel || caption) && (
        <figcaption className="mt-3 flex flex-wrap items-baseline justify-center gap-x-2 text-xs leading-relaxed text-[#4B5A4F]">
          {figureLabel && (
            <span className="font-semibold text-[#0F4C29] tabular-nums">{figureLabel}</span>
          )}
          {figureLabel && caption && <span aria-hidden="true" className="text-[#9AB1A1]">·</span>}
          {caption && (
            <span className="font-serif text-sm italic text-[#38463C]">{caption}</span>
          )}
        </figcaption>
      )}
    </figure>
  );
}
