"use client";

// A vinyl record that reflects the real playback state and selected track.
// The CSS rotation starts only while the shared audio player is playing.

import Image from "next/image";
import { useMusic } from "./MusicProvider";
import styles from "./VinylRecord.module.css";

export default function VinylRecord() {
  const { activeTrack, isPlaying } = useMusic();

  return (
    <div className={styles.stage}>
      <div
        className={styles.record + (isPlaying ? " " + styles.spinning : "")}
        role="img"
        aria-label={activeTrack ? "Vinyl record showing " + activeTrack.title + " by " + activeTrack.artist : "Vinyl record"}
      >
        <div className={styles.grooves} />
        <div className={styles.label}>
          {activeTrack?.coverSrc ? (
            <Image
              key={activeTrack.id}
              src={activeTrack.coverSrc}
              alt=""
              fill
              sizes="(max-width: 768px) 42vw, 220px"
              className={styles.cover}
            />
          ) : (
            <span className={styles.defaultLabel}>D</span>
          )}
          <span className={styles.spindle} />
        </div>
      </div>
      <div className={styles.reflection} aria-hidden="true" />
    </div>
  );
}
