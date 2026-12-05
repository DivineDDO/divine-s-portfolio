"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./MusicWidget.module.css";
import { useMusic } from "@/components/music/MusicProvider";

// Small reusable SVG icons keep the player lightweight and independent of an
// additional icon package.
function Icon({ name, size = 16 }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  if (name === "play") return <svg {...common}><path d="m8 5 12 7-12 7V5Z" fill="currentColor" stroke="none" /></svg>;
  if (name === "pause") return <svg {...common}><path d="M9 5v14M15 5v14" strokeWidth="2.5" /></svg>;
  if (name === "list") return <svg {...common}><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" strokeWidth="2.2" /></svg>;
  if (name === "minimise") return <svg {...common}><path d="M5 12h14" /></svg>;
  if (name === "music") return <svg {...common}><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></svg>;
  return null;
}

export default function MusicWidget() {
  const {
    tracks,
    collections,
    activeTrack,
    isPlaying,
    audioError,
    autoplayBlocked,
    togglePlayback,
    selectTrack,
  } = useMusic();

  const [isPlaylistOpen, setIsPlaylistOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [activeCollection, setActiveCollection] = useState(collections.MY_MUSIC);
  const [coverFailed, setCoverFailed] = useState(false);

  // Try the next track artwork again whenever the selected song changes.
  useEffect(() => setCoverFailed(false), [activeTrack?.id]);

  const visibleTracks = tracks.filter((track) => track.collection === activeCollection);

  // The widget only controls presentation. The shared provider owns audio,
  // current track, autoplay handling and playback state.
  if (isMinimized) {
    return (
      <div className={styles.player}>
        <button type="button" className={styles.restoreButton} onClick={() => setIsMinimized(false)} aria-label="Show music player" title="Show music player">
          <Icon name="music" size={15} />
          <span className={styles.statusIndicator + (isPlaying ? " " + styles.statusPlaying : "")} />
        </button>
      </div>
    );
  }

  return (
    <div className={styles.player}>
      {isPlaylistOpen && (
        <div className={styles.playlistPanel} role="dialog" aria-label="Music playlist">
          <div className={styles.panelHeader}>
            <span className={styles.panelTitle}>Music collection</span>
            <button type="button" className={styles.panelClose} onClick={() => setIsPlaylistOpen(false)} aria-label="Close playlist" title="Close playlist">
              <Icon name="minimise" size={15} />
            </button>
          </div>

          <div className={styles.collectionTabs}>
            <button
              type="button"
              className={styles.collectionTab + (activeCollection === collections.MY_MUSIC ? " " + styles.activeTab : "")}
              onClick={() => setActiveCollection(collections.MY_MUSIC)}
              aria-pressed={activeCollection === collections.MY_MUSIC}
            >
              My Music
            </button>
            <button
              type="button"
              className={styles.collectionTab + (activeCollection === collections.INSPIRATION ? " " + styles.activeTab : "")}
              onClick={() => setActiveCollection(collections.INSPIRATION)}
              aria-pressed={activeCollection === collections.INSPIRATION}
            >
              Inspiration
            </button>
          </div>

          <div className={styles.trackList}>
            {visibleTracks.length > 0 ? visibleTracks.map((track) => {
              const isCurrentTrack = track.id === activeTrack?.id;
              return (
                <button
                  type="button"
                  key={track.id}
                  className={styles.trackRow + (isCurrentTrack ? " " + styles.currentTrack : "")}
                  onClick={() => {
                    selectTrack(track);
                    setCoverFailed(false);
                    setIsPlaylistOpen(false);
                  }}
                  aria-current={isCurrentTrack ? "true" : undefined}
                >
                  <span className={styles.trackMarker}>
                    {isCurrentTrack && isPlaying
                      ? <span className={styles.equaliser} aria-hidden="true"><span /><span /><span /></span>
                      : <Icon name="play" size={12} />}
                  </span>
                  <span className={styles.trackText}>
                    <span className={styles.trackTitle}>{track.title || "Untitled track"}</span>
                    <span className={styles.trackArtist}>{track.artist || "Unknown artist"}</span>
                  </span>
                </button>
              );
            }) : (
              <p className={styles.emptyState}>
                {activeCollection === collections.INSPIRATION ? "No inspiration tracks added yet." : "No tracks added yet."}
              </p>
            )}
          </div>
        </div>
      )}

      <div className={styles.quickControls}>
        <button type="button" className={styles.controlButton} onClick={togglePlayback} aria-label={isPlaying ? "Pause music" : "Play music"} title={isPlaying ? "Pause music" : "Play music"} disabled={!activeTrack}>
          <Icon name={isPlaying ? "pause" : "play"} size={15} />
        </button>
        <button type="button" className={styles.controlButton + (isPlaylistOpen ? " " + styles.controlActive : "")} onClick={() => setIsPlaylistOpen((open) => !open)} aria-label="Open music playlist" aria-expanded={isPlaylistOpen} title="Browse music">
          <Icon name="list" size={16} />
        </button>
        <button type="button" className={styles.controlButton} onClick={() => { setIsPlaylistOpen(false); setIsMinimized(true); }} aria-label="Minimise music player" title="Minimise music player">
          <Icon name="minimise" size={15} />
        </button>
      </div>

      <button
        type="button"
        className={styles.coverButton + (isPlaying ? " " + styles.coverPlaying : "")}
        onClick={togglePlayback}
        aria-label={isPlaying ? "Pause background music" : "Play background music"}
        title={audioError ? "Unable to load this music file." : autoplayBlocked ? "Click to start music. Your browser blocked autoplay." : activeTrack ? activeTrack.title + " — " + activeTrack.artist : "Open music player"}
      >
        {activeTrack?.coverSrc && !coverFailed ? (
          <Image
            key={activeTrack.id}
            src={activeTrack.coverSrc}
            alt=""
            fill
            sizes="48px"
            className={styles.coverImage}
            onError={() => setCoverFailed(true)}
          />
        ) : (
          <span className={styles.coverFallback}><Icon name="music" size={19} /></span>
        )}
        <span className={styles.statusIndicator + (isPlaying ? " " + styles.statusPlaying : "")} />
      </button>
    </div>
  );
}
