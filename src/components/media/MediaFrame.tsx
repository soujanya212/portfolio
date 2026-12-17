import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { MediaAsset } from '../../types/portfolio';

interface MediaFrameProps {
  asset: MediaAsset;
  priority?: boolean;
  className?: string;
  onInspect?: (asset: MediaAsset) => void;
  showCaption?: boolean;
}

const DEFAULT_ASPECT: Record<MediaAsset['orientation'], string> = {
  landscape: 'aspect-[16/10]',
  portrait: 'aspect-[3/4]',
  mobile: 'aspect-[9/19]',
  diagram: 'aspect-[16/10]',
  square: 'aspect-square',
};

export function MediaFrame({
  asset,
  priority = false,
  className = '',
  onInspect,
  showCaption = false,
}: MediaFrameProps) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'missing'>('loading');

  const aspect = asset.aspectClass ?? DEFAULT_ASPECT[asset.orientation];
  const fitClass =
    asset.fit === 'cover'
      ? 'object-cover'
      : asset.orientation === 'diagram' || asset.orientation === 'mobile'
        ? 'object-contain p-2'
        : 'object-cover';

  const isInspectable = Boolean(onInspect);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!onInspect) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onInspect(asset);
    }
  };

  return (
    <figure className={`group flex flex-col ${className}`}>
      <div
        role={isInspectable ? 'button' : undefined}
        tabIndex={isInspectable ? 0 : undefined}
        onClick={isInspectable ? () => onInspect?.(asset) : undefined}
        onKeyDown={isInspectable ? handleKeyDown : undefined}
        aria-label={isInspectable ? `Inspect ${asset.title} in fullscreen viewer` : undefined}
        className={`relative w-full overflow-hidden rounded-sm border border-hairline bg-obsidian ${aspect} ${
          isInspectable
            ? 'cursor-zoom-in transition-colors duration-200 hover:border-[#3F3F46] focus-visible:border-lavender'
            : ''
        }`}
      >
        {status !== 'missing' && (
          <img
            src={asset.src}
            alt={asset.alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onLoad={() => setStatus('loaded')}
            onError={() => setStatus('missing')}
            className={`h-full w-full transition-opacity duration-300 ${fitClass} ${
              status === 'loaded' ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* Designed dark placeholder until user supplies real media asset */}
        {status === 'missing' && (
          <div className="absolute inset-0 flex flex-col justify-between bg-surface p-5 sm:p-6">
            {/* Subtle architectural blueprint grid */}
            <div
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #292929 1px, transparent 1px), linear-gradient(to bottom, #292929 1px, transparent 1px)',
                backgroundSize: '36px 36px',
              }}
            />
            <div className="relative z-10 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-lavender/80" />
                Preview
              </span>
              <span className="font-mono text-[10px] text-dim">{asset.src.split('/').pop()}</span>
            </div>

            <div className="relative z-10 my-auto py-3">
              <p className="font-display text-base font-medium tracking-tight text-ink sm:text-lg">
                {asset.title}
              </p>
              {asset.subtitle && (
                <p className="mt-1.5 max-w-md text-xs leading-relaxed text-muted sm:text-sm">
                  {asset.subtitle}
                </p>
              )}
            </div>

            <div className="relative z-10 flex items-center justify-between border-t border-hairline/90 pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
              <span>Ready for drop-in asset</span>
              <span className="text-lavender/90">Auto-scales on replace</span>
            </div>
          </div>
        )}

        {isInspectable && (
          <span
            className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-sm border border-hairline bg-void/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-silver opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
            aria-hidden="true"
          >
            <Maximize2 className="h-3 w-3 text-lavender" />
            Expand
          </span>
        )}
      </div>

      {showCaption && (asset.caption || asset.subtitle) && (
        <figcaption className="mt-2.5 text-xs text-muted">
          <span>{asset.caption ?? asset.subtitle}</span>
        </figcaption>
      )}
    </figure>
  );
}
