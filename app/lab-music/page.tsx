import type { Metadata } from "next";
import LabNote from "../components/LabNote";

export const metadata: Metadata = { title: "Lab: Music in the café" };

// Planted: audio that plays by itself and loops, with no controls.
// Expected: 1.4.2 fails (needs a person if the browser holds the sound back).
export default function LabMusic() {
  return (
    <div>
      <LabNote />
      <h1>Welcome</h1>
      <p>Enjoy the music.</p>
      <audio id="music" src="/lab-tone.wav" autoPlay loop />
    </div>
  );
}
