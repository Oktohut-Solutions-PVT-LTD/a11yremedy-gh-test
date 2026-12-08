import type { Metadata } from "next";
import LabNote from "../components/LabNote";

export const metadata: Metadata = { title: "Lab: Our story in video" };

// Planted: a muted looping background video, a video with captions and
// descriptions tracks and a transcript link, a YouTube embed, an audio
// player. Expected: 1.2.1, 1.2.2, 1.2.3, 1.2.5 need a person; 1.2.4 and
// 1.4.2 not applicable; 2.1.2 passes.
export default function LabMedia() {
  return (
    <div>
      <LabNote />
      <h1>Our story</h1>
      <section className="hero">
        <video id="bg" autoPlay muted loop playsInline width={640} height={200} />
      </section>
      <section id="watch">
        <h2>How it&apos;s made</h2>
        <video id="made" controls width={320} height={180}>
          <track kind="captions" srcLang="en" label="English" src="/made.vtt" />
          <track kind="descriptions" srcLang="en" src="/made-ad.vtt" />
        </video>
        <p>
          <a href="/made-transcript">Read the transcript</a>
        </p>
      </section>
      <iframe
        id="yt"
        title="Interview"
        width={320}
        height={180}
        src="https://www.youtube.com/embed/M7lc1UVf-VE?rel=0"
      />
      <audio id="pod" controls src="/lab-tone.wav" />
    </div>
  );
}
