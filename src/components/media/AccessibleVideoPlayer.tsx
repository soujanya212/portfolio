import { useRef, useState } from 'react';
import { Maximize, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { VideoAsset } from '../../types/portfolio';

interface AccessibleVideoPlayerProps {
  video: VideoAsset;
  compact?: boolean;
}

export function AccessibleVideoPlayer({ video, compact = false }: AccessibleVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [videoMissing, setVideoMissing] = useState(false);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v || videoMissing) return;
    if (v.paused) {
      v.play().catch(() => {});
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = videoRef.current;
    if (!v || !duration) return;
    const nextPct = Number(e.target.value);
    v.currentTime = (nextPct / 100) * duration;
    setProgress(nextPct);
  };

  const handleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      el.requestFullscreen?.().catch(() => {});
    }
  };

  const formatSec = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = Math.floor(s % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div
      ref={containerRef}
      className="overflow-hidden rounded-sm border border-hairline bg-obsidian"
    >
      <div className={`relative w-full bg-void ${video.aspectClass ?? 'aspect-video'}`}>
        {!videoMissing ? (
          <video
            ref={videoRef}
            src={video.src}
            poster={video.poster}
            muted={isMuted}
            playsInline
            preload="metadata"
            onClick={togglePlay}
            onError={() => setVideoMissing(true)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
            onTimeUpdate={(e) => {
              const cur = e.currentTarget.currentTime;
              const dur = e.currentTarget.duration || 1;
              setCurrentTime(cur);
              setProgress((cur / dur) * 100);
            }}
            onEnded={() => setIsPlaying(false)}
            className="h-full w-full cursor-pointer object-contain"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-surface p-6 text-center">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-obsidian">
              <Play className="h-4 w-4 text-lavender" />
            </div>
            <p className="font-display text-sm font-medium text-ink sm:text-base">
              {video.title}
            </p>
            <p className="mt-1.5 max-w-md text-xs leading-relaxed text-muted">
              {video.caption}
            </p>
            <span className="mt-3 rounded-sm border border-hairline bg-void px-2.5 py-1 font-mono text-[10px] text-dim">
              Drop video at public{video.src}
            </span>
          </div>
        )}
      </div>

      {/* Accessible custom playback control bar */}
      <div
        className={`flex flex-nowrap items-center gap-2.5 border-t border-hairline bg-obsidian px-3 sm:px-4 ${
          compact ? 'py-2.5' : 'py-3'
        }`}
      >
        <button
          type="button"
          onClick={togglePlay}
          disabled={videoMissing}
          aria-label={isPlaying ? 'Pause video demonstration' : 'Play video demonstration'}
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-hairline bg-surface text-silver transition-colors hover:border-[#3F3F46] disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        </button>

        <input
          type="range"
          min={0}
          max={100}
          step={0.5}
          value={progress}
          onChange={handleSeek}
          disabled={videoMissing}
          aria-label="Video playback progress"
          className="h-1 min-w-0 flex-1 cursor-pointer accent-[#B2AED8] disabled:cursor-not-allowed disabled:opacity-40"
        />

        <span className="shrink-0 font-mono text-[11px] tabular-nums text-muted">
          {formatSec(currentTime)} / {formatSec(duration)}
        </span>

        <button
          type="button"
          onClick={toggleMute}
          disabled={videoMissing}
          aria-label={isMuted ? 'Unmute video' : 'Mute video'}
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-hairline bg-surface text-silver transition-colors hover:border-[#3F3F46] disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
        </button>

        <button
          type="button"
          onClick={handleFullscreen}
          aria-label="Toggle fullscreen video"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-hairline bg-surface text-silver transition-colors hover:border-[#3F3F46]"
        >
          <Maximize className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
