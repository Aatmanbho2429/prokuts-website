import { Btn } from "@/components/btn";
import { Checks } from "@/components/checks";
import { Drive } from "@/components/drive";
import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { Page } from "@/components/page";
import { Reel } from "@/components/reel";
import s from "./home.module.css";

const questions = [
  {
    q: "How much do you charge to edit a YouTube video?",
    a: "We charge ₹2,500 per YouTube video. If your video is very long or needs heavy animation, we tell you the price before we start.",
  },
  {
    q: "How long will my video take?",
    a: "It depends on how much footage you have and the style you want. We give you a delivery date when you book. If you have a fixed upload date, write it in the form.",
  },
  {
    q: "Do you edit YouTube Shorts and Instagram Reels?",
    a: "Yes. We edit vertical videos from scratch, and we also cut Shorts and Reels out of long videos you already have.",
  },
  {
    q: "Do I need to know any editing?",
    a: "No. We are your YT video editor. You send the footage, we do all the editing, and you get the finished video.",
  },
  {
    q: "Do you make wedding cards too?",
    a: "Yes. We make printed wedding cards, digital cards and wedding invitation videos for WhatsApp. If we also edit your wedding video, we make everything match.",
  },
];

export default function Home() {
  return (
    <Page>
      <Hero />

      <section aria-labelledby="services">
        <div className={`section ${s.intro}`}>
          <h2 id="services">Our video editing and design services</h2>
          <p className="lede">
            Looking for a YouTube video editor? You have found us. We do the whole job ourselves, from your first raw
            clip or rough idea to the finished file.
          </p>
        </div>
        <Reel />
      </section>

      <section className="ink" aria-labelledby="checks">
        <div className={`section ${s.checks}`}>
          <h2 id="checks">What we check in every video we edit</h2>
          <p className="lede">We go back and fix five things before you see the first version.</p>
        </div>
        <Checks />
      </section>

      <section className="paper section" aria-labelledby="how">
        <div className={s.how}>
          <h2 id="how">How it works</h2>
          <ol>
            <li className={s.book}>
              <h3>Book.</h3>
              <p>Fill in one short form. Tell us about your channel and the video you want.</p>
            </li>
            <li className={s.send}>
              <h3>Send your footage.</h3>
              <p>Share a Google Drive or WeTransfer link with your raw clips and any notes.</p>
            </li>
            <li className={s.edit}>
              <h3>We edit.</h3>
              <p>
                We cut, fix the sound, grade the colour and add titles and captions. You know the delivery date before
                we start.
              </p>
            </li>
            <li className={s.upload}>
              <h3>You upload.</h3>
              <p>
                Watch the first version and tell us what to change. We fix it and send you the final file, ready for
                YouTube.
              </p>
            </li>
          </ol>
          <p className={s.filming}>You are back to filming.</p>
        </div>
      </section>

      <section className={`amber section ${s.price}`} aria-labelledby="price">
        <div>
          <h2 id="price">
            YouTube video editing price: <strong>₹2,500</strong> per video
          </h2>
          <p className="lede">One video, one price. You know the cost before you send a single clip.</p>
          <Btn href="/contact#book">Book your edit</Btn>
        </div>
        <div className={s.printer}>
          <div className={s.receipt}>
            <p>We take care of:</p>
            <ul>
              <li>Clean cuts and steady pacing</li>
              <li>Sound clean-up, background music and effects</li>
              <li>Colour correction and colour grading</li>
              <li>Titles, captions and simple motion graphics</li>
              <li>A final file ready for YouTube</li>
            </ul>
            <p className={s.total}>
              One video <b>₹2,500</b>
            </p>
            <p className={s.small}>
              Very long videos and heavy animation can cost more. We tell you the price before we start.
            </p>
          </div>
        </div>
      </section>

      <Faq title="Questions before you book" items={questions} />

      <section className={`red section ${s.last}`}>
        <div>
          <h2>Got footage sitting on a hard drive?</h2>
          <p className="lede">Send it to us. We will turn it into your next upload.</p>
          <Btn href="/contact#book">Book your edit</Btn>
        </div>
        <Drive />
      </section>
    </Page>
  );
}
