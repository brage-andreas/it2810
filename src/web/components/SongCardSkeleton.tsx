import { cn } from "../utils/cn.ts";

interface SongCardSkeletonProps {
  fill?: boolean;
  height?: `h-${number}`;
  width?: `w-${number}`;
}

export const SongCardSkeleton = ({ fill, height = "h-48", width = "w-48" }: SongCardSkeletonProps) => {
  const w = fill ? "w-full" : width;
  const h = fill ? "h-fit" : height;

  const textContainerWidth = fill
    ? "w-[calc(100%-var(--spacing)*4)]"
    : `w-[calc(var(--spacing)*(${width.slice(2)}-4))]`;

  return (
    <section className="flex flex-col gap-0 w-full bg-white/5 border border-white/10 rounded-lg">
      <div className="relative">
        <div
          className={cn(
            "aspect-square object-cover rounded-t-lg transition-all  animate-pulse bg-[rgba(255,255,255,0.1)]",
            h,
            w
          )}
        />

        <div
          aria-hidden="true"
          className={cn("absolute bottom-0 left-0 bg-gradient-to-t from-black/35 via-black/35 to-transparent h-16", w)}
        />
        <div className={cn("absolute bottom-2 left-2 flex flex-col gap-2 overflow-hidden", textContainerWidth)}>
          <span className="text-white text-lg/5 max-w-full truncate drop-shadow-lg w-24 h-4.5 bg-gray-500  animate-pulse rounded" />
          <span className="max-w-full w-18 h-3.5 drop-shadow-md bg-gray-500 animate-pulse rounded mb-1" />
        </div>
      </div>
      <div className="flex justify-between items-center px-2 py-2 gap-2 h-full" data-testid="song-card-bottom-section">
        <section className="flex flex-row gap-2 items-center w-full">
          <div className="flex flex-row gap-2 items-baseline w-full">
            <span className="bg-gray-500 w-[1.2em] h-[1.2em] animate-pulse rounded" />
            <span className="bg-gray-500 w-[50%] h-[1.2em] animate-pulse rounded" />
          </div>
        </section>
        <span className="bg-gray-500 p-2 animate-pulse rounded-full" />
      </div>
    </section>
  );
};
