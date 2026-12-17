import { MediaAsset } from '../../types/portfolio';
import { MediaFrame } from './MediaFrame';

interface MobileDeviceFrameProps {
  asset: MediaAsset;
  onInspect?: (asset: MediaAsset) => void;
}

/**
 * Minimal dark device frame preserving the original mobile screenshot aspect ratio.
 */
export function MobileDeviceFrame({ asset, onInspect }: MobileDeviceFrameProps) {
  return (
    <div className="flex flex-col items-center">
      <div className="w-full max-w-[260px] rounded-[22px] border border-[#2F2F35] bg-[#111113] p-2.5 shadow-[0_18px_50px_rgba(0,0,0,0.6)]">
        {/* Top earpiece & status indicator */}
        <div className="mb-2 flex items-center justify-center gap-2">
          <span className="h-1 w-10 rounded-full bg-[#27272B]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#27272B]" />
        </div>

        {/* Inner screen preserving mobile aspect ratio */}
        <div className="overflow-hidden rounded-[14px] border border-hairline bg-void">
          <MediaFrame
            asset={{ ...asset, orientation: 'mobile', aspectClass: asset.aspectClass ?? 'aspect-[9/19]', fit: 'contain' }}
            onInspect={onInspect}
          />
        </div>

        {/* Bottom gesture pill */}
        <div className="mt-2.5 flex justify-center">
          <span className="h-1 w-14 rounded-full bg-[#27272B]" />
        </div>
      </div>

      <div className="mt-3 text-center">
        <p className="font-display text-sm font-medium text-ink">{asset.title}</p>
        {asset.subtitle && <p className="mt-0.5 text-xs text-muted">{asset.subtitle}</p>}
      </div>
    </div>
  );
}
