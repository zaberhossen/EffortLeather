"use client";

import { useRef, useState } from "react";

const VIDEOS = [{ src: "/videos/video_02.mp4", label: "Craftsmanship in Action" }];

export default function VideoShowcase() {
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  function handlePlay(index: number) {
    videoRefs.current.forEach((video, i) => {
      if (video && i !== index && !video.paused) video.pause();
    });
    const video = videoRefs.current[index];
    if (video) {
      video.muted = false;
      video.play();
    }
    setPlayingIndex(index);
  }

  return (
    <section className="videos" id="videos">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">In Motion</span>
          <h2>See Our Leather &amp; Craft in Action</h2>
          <p>
            A closer look at the material and the work behind it — from hide to finished
            leather. Tap play to watch.
          </p>
        </div>

        <div className="video-grid">
          {VIDEOS.map((v, index) => (
            <article
              className={`video-card${playingIndex === index ? " playing" : ""}`}
              key={v.src}
            >
              <video
                ref={(el) => {
                  videoRefs.current[index] = el;
                }}
                preload="metadata"
                playsInline
                controls
                loop
                muted
                onPause={(e) => {
                  if (!e.currentTarget.ended) {
                    setPlayingIndex((cur) => (cur === index ? null : cur));
                  }
                }}
                onPlay={() => setPlayingIndex(index)}
              >
                <source src={v.src} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div className="video-cover" onClick={() => handlePlay(index)}>
                <span className="play-btn" aria-hidden="true">
                  <i className="ri-play-fill"></i>
                </span>
                <span className="video-label">{v.label}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
