"use client";

import { FadeUp } from "@/components/ScrollReveal";
import SectionHeading from "./SectionHeading";
import VinylRecord from "@/components/music/VinylRecord";
import { useMusic } from "@/components/music/MusicProvider";

function PlayerButton({ label, onClick, children, primary = false }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} className={"grid h-12 w-12 place-items-center rounded-full border transition-transform hover:scale-105 " + (primary ? "border-olive bg-olive text-cream hover:bg-olive-night" : "border-olive/25 text-olive hover:bg-olive/10")}>
      {children}
    </button>
  );
}

export default function MusicSection() {
  const { activeTrack, isPlaying, togglePlayback, nextTrack, previousTrack, audioError, autoplayBlocked } = useMusic();

  return (
    <section id="music" className="relative overflow-hidden bg-cream px-6 py-28 md:px-10 md:py-36">
      <SectionHeading number="05" title="Music" />
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <FadeUp>
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-olive">Sound / Story / Expression</p>
          <h3 className="mt-5 font-display text-4xl leading-tight text-olive-night md:text-6xl">Another way to tell a story.</h3>
          <p className="mt-7 max-w-xl text-sm leading-7 text-olive-deep md:text-base">Music is where I explore the stories behind what I learn and experience. I create Christian rap that blends faith, honesty and reflection. It is another way I communicate: not only through visuals and design, but through rhythm, lyricism and testimony.</p>
          <div className="mt-10 border-y border-olive/20 py-5">
            <p className="text-[10px] uppercase tracking-[0.25em] text-olive">Now selected</p>
            <h4 className="mt-2 font-display text-2xl text-olive-night">{activeTrack?.title ?? "Choose a track"}</h4>
            <p className="mt-1 text-sm text-olive-deep">{activeTrack?.artist ?? "Your music will appear here"}</p>
            <div className="mt-5 flex items-center gap-3">
              <PlayerButton label="Previous track" onClick={previousTrack}><span aria-hidden="true">|◀</span></PlayerButton>
              <PlayerButton label={isPlaying ? "Pause music" : "Play music"} onClick={togglePlayback} primary><span aria-hidden="true" className="text-lg">{isPlaying ? "Ⅱ" : "▶"}</span></PlayerButton>
              <PlayerButton label="Next track" onClick={nextTrack}><span aria-hidden="true">▶|</span></PlayerButton>
              <span className="ml-2 text-[10px] uppercase tracking-[0.2em] text-olive/65">{isPlaying ? "Playing" : "Paused"}</span>
            </div>
            {autoplayBlocked && <p className="mt-3 text-xs text-olive">Your browser blocked autoplay. Press Play to start the track.</p>}
            {audioError && <p className="mt-3 text-xs text-red-800">This audio file could not be loaded. Try another track.</p>}
          </div>
          <p className="mt-5 text-xs text-olive/60">Use the floating player in the corner to browse the full music collection.</p>
        </FadeUp>
        <FadeUp delay={0.15}>
          <VinylRecord />
          <p className="mt-5 text-center text-[10px] uppercase tracking-[0.3em] text-olive/60">{isPlaying ? "Now spinning" : "On the turntable"}</p>
        </FadeUp>
      </div>
    </section>
  );
}
