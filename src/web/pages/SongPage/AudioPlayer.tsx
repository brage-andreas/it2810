import { IconPlayerPauseFilled, IconPlayerPlayFilled } from "@tabler/icons-react";
import { type ChangeEvent, useEffect, useRef, useState } from "react";
import { secondsToMinutes } from "date-fns";
import { Input } from "@headlessui/react";
import { Button } from "../../components/catalyst-ui/Button.tsx";
import { Text } from "../../components/catalyst-ui/Text.tsx";
import { cn } from "../../utils/cn.ts";

interface AudioPlayerProps {
  className?: string;
  src: string;
}

export default function AudioPlayer({ className, src }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.25);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    audio.volume = volume;

    const updateProgress = () => {
      if (!audio.duration) {
        return;
      }

      setProgress((audio.currentTime / audio.duration) * 100);
    };

    audio.addEventListener("timeupdate", updateProgress);

    // eslint-disable-next-line consistent-return
    return () => {
      audio.removeEventListener("timeupdate", updateProgress);
    };

    // This hook should only run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (progress === 100) {
      setIsPlaying(false);
      setProgress(0);
    }
  }, [progress]);

  const togglePlay = () => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    if (isPlaying) {
      audio.pause();
    } else {
      void audio.play();
    }

    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e: ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;

    if (!audio?.duration) {
      return;
    }

    const newProgress = Number(e.target.value);
    const newTime = (newProgress / 100) * audio.duration;

    audio.currentTime = newTime;

    setProgress(newProgress);
  };

  const handleVolume = (e: ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    const newVolume = Number(e.target.value);

    if (audio) {
      audio.volume = newVolume;
    }

    setVolume(newVolume);
  };

  const seekSeconds = Math.floor((progress / 100) * (audioRef.current?.duration || 0)) % 60;
  const seekMinutes = secondsToMinutes(seekSeconds);
  const totalSeconds = audioRef.current?.duration ? Math.floor(audioRef.current.duration) % 60 : 0;
  const totalMinutes = audioRef.current?.duration ? secondsToMinutes(totalSeconds) : 0;

  return (
    <div
      aria-label="Audio player"
      className={cn("flex flex-row items-center gap-3 bg-white/5 p-2 rounded-lg w-full max-w-md", className)}
    >
      <Button
        aria-label="Play song preview"
        className="rounded-sm p-[calc(--spacing(2.5)-1px)] sm:p-[calc(--spacing(1.5)-1px)]"
        onClick={togglePlay}
        plain
      >
        {isPlaying ? <IconPlayerPauseFilled size={20} /> : <IconPlayerPlayFilled size={20} />}
      </Button>

      <div className="relative flex items-center w-full">
        <Input
          aria-label="Seek"
          className="w-full rounded-full h-2 appearance-none cursor-pointer accent-purple-200"
          max="100"
          min="0"
          onChange={handleSeek}
          style={{
            background: `linear-gradient(to right, var(--color-purple-300) ${progress}%, color-mix(in oklab, var(--color-white) 10%, transparent) ${progress}%)`,
          }}
          type="range"
          value={progress}
        />
        <div className="absolute left-1 -bottom-4">
          <Text
            aria-label="Seek time"
            className="text-[8px]"
          >{`${seekMinutes}:${seekSeconds.toString().padStart(2, "0")}`}</Text>
        </div>
        <div className="absolute right-1 -bottom-4">
          <Text
            aria-label="Total time"
            className="text-[8px] text-right"
          >{`${totalMinutes}:${totalSeconds.toString().padStart(2, "0")}`}</Text>
        </div>
      </div>

      <Input
        aria-label="Volume"
        className="w-full sm:w-1/3 rounded-full h-2 appearance-none cursor-pointer accent-zinc-400"
        max="1"
        min="0"
        onChange={handleVolume}
        step="0.01"
        style={{
          background: `linear-gradient(to right, var(--color-zinc-500) ${volume * 100}%, color-mix(in oklab, var(--color-white) 10%, transparent) ${volume * 100}%)`,
        }}
        type="range"
        value={volume}
      />

      <audio ref={audioRef} src={src} />
    </div>
  );
}
