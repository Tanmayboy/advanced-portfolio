
'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  Music,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
  ListMusic,
} from 'lucide-react';
import { songs } from '@/lib/data';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';
import Image from 'next/image';

export function MusicPlayer() {
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const currentSong = songs[currentSongIndex];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const setAudioData = () => {
      setDuration(audio.duration);
    };

    const setAudioTime = () => {
      setProgress(audio.currentTime);
    };

    const handleEnded = () => {
      handleNext();
    };

    audio.addEventListener('loadeddata', setAudioData);
    audio.addEventListener('timeupdate', setAudioTime);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('loadeddata', setAudioData);
      audio.removeEventListener('timeupdate', setAudioTime);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentSongIndex]);
  
  useEffect(() => {
    if (audioRef.current) {
        audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted])

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(e => console.error("Playback failed", e));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentSongIndex]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    setCurrentSongIndex((prevIndex) => (prevIndex + 1) % songs.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentSongIndex((prevIndex) => (prevIndex - 1 + songs.length) % songs.length);
    setIsPlaying(true);
  };

  const handleVolumeChange = (value: number[]) => {
    const newVolume = value[0];
    setVolume(newVolume);
    if(newVolume === 0) setIsMuted(true);
    else setIsMuted(false);
  };

  const handleMuteToggle = () => {
    setIsMuted(!isMuted);
  }

  const handleProgressChange = (value: number[]) => {
    if (audioRef.current) {
      audioRef.current.currentTime = value[0];
    }
  };
  
  const handleSongSelect = (index: number) => {
    setCurrentSongIndex(index);
    setIsPlaying(true);
  };

  const formatTime = (timeInSeconds: number) => {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <DialogTrigger asChild>
        <Button
          variant="default"
          size="icon"
          className="fixed bottom-20 right-8 z-50 rounded-full shadow-lg h-12 w-12"
          aria-label="Open Music Player"
        >
          <Music className="h-6 w-6" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md p-0">
        <div className="relative">
            <div className="aspect-square w-full overflow-hidden rounded-t-lg">
                <Image 
                    src={currentSong.artwork} 
                    alt={`Artwork for ${currentSong.title}`} 
                    fill
                    className="object-cover"
                    data-ai-hint="music album cover"
                />
                <div className="absolute inset-0 bg-black/40" />
            </div>
            <div className="absolute bottom-4 left-4 text-white">
                <p className="text-sm text-white/80">Now Playing</p>
                <h2 className="text-xl font-bold">{currentSong.title}</h2>
                <h3 className="text-md">{currentSong.artist}</h3>
            </div>
            <DialogHeader className="absolute top-0 left-0 right-0 p-4">
                 <DialogTitle className="sr-only">Music Player</DialogTitle>
                 <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsDialogOpen(false)}
                    className="absolute top-2 right-2 h-8 w-8 text-white/80 hover:text-white bg-black/20 hover:bg-black/40"
                  >
                    <X className="h-4 w-4" />
                    <span className="sr-only">Close</span>
                  </Button>
            </DialogHeader>
        </div>
        
        <div className="p-6 space-y-4">
            <div className="space-y-2">
                <Slider
                    value={[progress]}
                    max={duration || 100}
                    step={1}
                    onValueChange={handleProgressChange}
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{formatTime(progress)}</span>
                    <span>{formatTime(duration)}</span>
                </div>
            </div>

            <div className="flex items-center justify-center gap-4">
                <Button variant="ghost" size="icon" onClick={handlePrev} className="h-12 w-12">
                    <SkipBack className="h-6 w-6" />
                </Button>
                <Button variant="default" size="icon" onClick={handlePlayPause} className="h-16 w-16 rounded-full">
                    {isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8" />}
                </Button>
                <Button variant="ghost" size="icon" onClick={handleNext} className="h-12 w-12">
                    <SkipForward className="h-6 w-6" />
                </Button>
            </div>
            
            <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" onClick={handleMuteToggle}>
                    {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                </Button>
                <Slider
                    value={[isMuted ? 0 : volume]}
                    max={1}
                    step={0.01}
                    onValueChange={handleVolumeChange}
                />
            </div>
        </div>

        <div className="max-h-48 overflow-y-auto border-t p-4">
             <h4 className="font-headline text-sm font-semibold mb-2 flex items-center gap-2"><ListMusic className="h-4 w-4" /> Playlist</h4>
             <ul className="space-y-1">
                {songs.map((song, index) => (
                    <li key={index}>
                        <button 
                            onClick={() => handleSongSelect(index)} 
                            className={cn(
                                "w-full text-left p-2 rounded-md transition-colors text-sm",
                                index === currentSongIndex ? "bg-primary/10 text-primary" : "hover:bg-accent"
                            )}
                        >
                           <span className="font-medium">{song.title}</span>
                           <span className="text-muted-foreground ml-2">- {song.artist}</span>
                        </button>
                    </li>
                ))}
             </ul>
        </div>

        <audio ref={audioRef} src={currentSong.src} />
      </DialogContent>
    </Dialog>
  );
}
