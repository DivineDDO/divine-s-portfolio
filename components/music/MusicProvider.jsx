"use client";

// MUSIC PROVIDER
// Shared control centre for every music feature. The floating player and the
// large vinyl display read the same state, so they always stay in sync.

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { MUSIC_COLLECTIONS, MUSIC_TRACKS } from "@/library/musicLibrary";

const MusicContext = createContext(null);
const STORAGE_KEY = "divine-portfolio-last-played-track";
const TRACKS = MUSIC_TRACKS.filter((track) => track.id && track.audioSrc);

export function MusicProvider({ children }) {
  const audioRef = useRef(null);
  const loadedTrackIdRef = useRef(null);
  const activeTrackIdRef = useRef(TRACKS[0]?.id ?? null);

  const [activeTrackId, setActiveTrackId] = useState(TRACKS[0]?.id ?? null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const [audioReady, setAudioReady] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  const activeTrack = TRACKS.find((track) => track.id === activeTrackId) ?? null;
  activeTrackIdRef.current = activeTrackId;

  // Load a track from the beginning. This is the only function that changes
  // the audio source, which keeps playback behaviour predictable.
  const loadTrack = useCallback((track, shouldPlay = false) => {
    const audio = audioRef.current;
    if (!audio || !track) return;

    audio.pause();
    audio.src = track.audioSrc;
    audio.load();

    try {
      audio.currentTime = 0;
    } catch {
      // Seeking may be unavailable until the browser has loaded metadata.
    }

    loadedTrackIdRef.current = track.id;
    setActiveTrackId(track.id);
    setAudioError(false);
    setAutoplayBlocked(false);

    if (shouldPlay) {
      const playRequest = audio.play();
      if (playRequest) {
        playRequest.catch((error) => {
          setIsPlaying(false);
          if (error?.name === "NotAllowedError") {
            setAutoplayBlocked(true);
          } else if (error?.name !== "AbortError") {
            setAudioError(true);
          }
        });
      }
    }
  }, []);

  // One audio element stays alive for the entire site, including when the
  // floating player is minimised or the visitor scrolls to another section.
  useEffect(() => {
    const audio = new Audio();
    audio.preload = "none";
    audio.volume = 0.2;
    audioRef.current = audio;
    setAudioReady(true);

    const handlePlay = () => {
      setIsPlaying(true);
      setAudioError(false);
      setAutoplayBlocked(false);
    };
    const handlePause = () => setIsPlaying(false);

    const handleEnded = () => {
      const currentIndex = TRACKS.findIndex(
        (track) => track.id === activeTrackIdRef.current
      );
      if (currentIndex < 0 || TRACKS.length === 0) return;
      const nextTrack = TRACKS[(currentIndex + 1) % TRACKS.length];
      loadTrack(nextTrack, true);
    };

    const handleError = () => {
      if (!audio.src) return;
      setIsPlaying(false);
      setAudioError(true);
    };

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("error", handleError);

    return () => {
      audio.pause();
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("error", handleError);
      audio.removeAttribute("src");
      audioRef.current = null;
    };
  }, [loadTrack]);

  // Remember the last selected track, but not its playback position.
  useEffect(() => {
    try {
      const savedTrackId = window.localStorage.getItem(STORAGE_KEY);
      if (savedTrackId && TRACKS.some((track) => track.id === savedTrackId)) {
        setActiveTrackId(savedTrackId);
      }
    } catch {
      // The music player still works if browser storage is disabled.
    }
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated || !activeTrackId) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, activeTrackId);
    } catch {
      // Remembering the selected track is optional.
    }
  }, [activeTrackId, isHydrated]);

  // Restore the selected track at 0:00 when the audio element is ready.
  useEffect(() => {
    if (!audioReady || !isHydrated || !activeTrack) return;
    if (loadedTrackIdRef.current !== activeTrack.id) {
      // Browsers may block autoplay. If that happens, the visitor can press Play.
      loadTrack(activeTrack, true);
    }
  }, [activeTrack, audioReady, isHydrated, loadTrack]);

  const togglePlayback = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !activeTrack) return;

    if (!audio.paused) {
      audio.pause();
      return;
    }

    if (loadedTrackIdRef.current !== activeTrack.id) {
      loadTrack(activeTrack, true);
      return;
    }

    setAudioError(false);
    const playRequest = audio.play();
    if (playRequest) {
      playRequest.catch((error) => {
        setIsPlaying(false);
        if (error?.name === "NotAllowedError") {
          setAutoplayBlocked(true);
        } else if (error?.name !== "AbortError") {
          setAudioError(true);
        }
      });
    }
  }, [activeTrack, loadTrack]);

  const selectTrack = useCallback((track) => {
    loadTrack(track, true);
  }, [loadTrack]);

  const moveTrack = useCallback((direction) => {
    if (TRACKS.length === 0) return;
    const currentIndex = TRACKS.findIndex(
      (track) => track.id === activeTrackIdRef.current
    );
    const nextIndex = (currentIndex + direction + TRACKS.length) % TRACKS.length;
    loadTrack(TRACKS[nextIndex], true);
  }, [loadTrack]);

  const value = useMemo(() => ({
    tracks: TRACKS,
    collections: MUSIC_COLLECTIONS,
    activeTrack,
    isPlaying,
    audioError,
    autoplayBlocked,
    togglePlayback,
    selectTrack,
    nextTrack: () => moveTrack(1),
    previousTrack: () => moveTrack(-1),
  }), [
    activeTrack,
    isPlaying,
    audioError,
    autoplayBlocked,
    togglePlayback,
    selectTrack,
    moveTrack,
  ]);

  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>;
}

export function useMusic() {
  const context = useContext(MusicContext);
  if (!context) throw new Error("useMusic must be used inside a MusicProvider.");
  return context;
}
