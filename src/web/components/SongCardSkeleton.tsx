import { cn } from "../utils/cn.ts";

interface SongCardSkeletonProps {
  className?: string;
}

export const SongCardSkeleton = ({ className }: SongCardSkeletonProps) => {
  return (
    <div className={cn("flex flex-col gap-0 w-full bg-white/5 border border-white/10 rounded-lg", className)}>
      <div className="relative">
        <div className="aspect-square object-cover rounded-t-lg transition-all animate-pulse bg-[rgba(255,255,255,0.1)]" />

        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-20 rounded-t-sm bg-linear-to-t from-black/75 via-black/45 to-transparent"
        />

        <div className="absolute inset-x-2 bottom-2 flex flex-col gap-2 overflow-hidden">
          <span className="text-white text-lg/5 max-w-full drop-shadow-lg w-24 h-4.5 bg-gray-500 animate-pulse rounded" />
          <span className="max-w-full w-18 h-3.5 drop-shadow-md bg-gray-500 animate-pulse rounded mb-1" />
        </div>
      </div>

      <div className="flex justify-between items-center px-2 py-2 gap-2 h-full" data-testid="song-card-bottom-section">
        <div className="flex flex-row gap-2 items-center w-full">
          <div className="flex flex-row gap-2 items-baseline w-full">
            <span className="bg-gray-500 w-[1.2em] h-[1.2em] animate-pulse rounded" />
            <span className="bg-gray-500 w-[50%] h-[1.2em] animate-pulse rounded" />
          </div>
        </div>
        <span className="bg-gray-500 p-2 animate-pulse rounded-full" />
      </div>
    </div>
  );
};
