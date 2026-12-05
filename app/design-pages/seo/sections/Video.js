import React from "react";

// Video slot: the content has no video file yet, so it shows the team's placeholder text + a play button.
export default function Video({ video }) {
  return (
    <figure>
      <div className="seo-media r169">
        <span className="seo-poster eds-small">{video.poster}</span>
        <button type="button" className="seo-play" aria-label={`تشغيل الفيديو: ${video.caption}`} />
        <span className="seo-dur eds-tag soft">{video.duration}</span>
      </div>
      <figcaption className="seo-caption eds-small">{video.caption}</figcaption>
    </figure>
  );
}
