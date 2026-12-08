import type { Metadata } from "next";
import Link from "next/link";
import LabNote from "../components/LabNote";
import GalleryBehaviour from "./GalleryBehaviour";

export const metadata: Metadata = { title: "Lab: Gallery" };

// Planted: two 16 px buttons side by side and one alone; "Send" named
// "Submit form"; a card link named differently from its text; a swipe area
// with buttons and one without; a drag-only slider; a button acting on
// mousedown; a devicemotion listener. Expected: 2.5.8 fail (#like, #share,
// not #alone); 2.5.3 fail (#send, #card); 2.5.1, 2.5.7, 2.5.2 need a person;
// 2.5.4 from devicemotion.
export default function LabGallery() {
  return (
    <div className="lab-gallery">
      <LabNote />
      <h1>Gallery</h1>
      <div className="icons">
        <button id="like" aria-label="Like" />
        <button id="share" aria-label="Share" />
      </div>
      <div>
        <button id="alone" aria-label="Help" />
      </div>
      <p>
        See{" "}
        <Link id="inline" href="/">
          the guide
        </Link>{" "}
        for more.
      </p>
      <button id="send" className="wide" aria-label="Submit form">
        Send
      </button>
      <button id="find" className="wide" aria-label="Find a store near you">
        Find a store
      </button>
      <Link id="card" className="wide" href="/" aria-label="GhostPrompter: an invisible teleprompter">
        Live Desktop app GhostPrompter scripts no one sees. A desktop teleprompter for calls and
        recordings.
      </Link>
      <div className="swipe-wrap">
        <div id="carousel" className="area">
          Slides
        </div>
        <button className="wide prev">Previous slide</button>
        <button className="wide next">Next slide</button>
      </div>
      <div id="swipe-only" className="area">
        Swipe to see more
      </div>
      <div id="slider" className="area" role="slider" aria-valuenow={3} aria-label="Price">
        Drag me
      </div>
      <button id="early" className="wide">
        Delete photo
      </button>
      <GalleryBehaviour />
    </div>
  );
}
