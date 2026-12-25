import type { Metadata } from "next";
import { apps, type App } from "@/components/apps";
import { Btn } from "@/components/btn";
import { Page } from "@/components/page";
import { RawToDone } from "@/components/raw";
import s from "./about.module.css";

export const metadata: Metadata = {
  title: "About ProKuts | Video Editing and Design Studio",
  description:
    "ProKuts is a video editing and design studio. We edit YouTube and wedding videos and design logos, posters, cards and websites. See how we work.",
};

const habits = [
  {
    title: "We learn your style first",
    text: "We watch your channel before we cut anything. The finished video should look like you on a good day.",
  },
  {
    title: "We tell you the price first",
    text: "You hear the full cost before we start, and it does not change unless the job does.",
  },
  {
    title: "We say what we see",
    text: "If the opening drags or the logo is trying to do too much, we tell you and show you another way.",
  },
  {
    title: "We keep your files private",
    text: "We do not post, share or reuse your footage without asking you.",
  },
];

function Tool({ app }: { app: App }) {
  return (
    <strong>
      {apps[app].logo}
      {apps[app].name}
    </strong>
  );
}

export default function About() {
  return (
    <Page>
      <header className={`paper ${s.top}`}>
        <h1 className="title">We are ProKuts, a video editing and design studio</h1>
        <RawToDone />
        <div className={s.intro}>
          <p className="lede">
            Send us raw footage, a wedding date or a logo idea scribbled on the back of a bill. We turn it into
            something people stop to look at.
          </p>
          <p>
            We edit YouTube videos and wedding videos. We design logos, banners, posters, ad posts, wedding cards and
            websites. We make animated videos. We do all of it ourselves, from start to finish.
          </p>
        </div>
      </header>

      <section className={`ink ${s.why}`} aria-labelledby="why">
        <svg width="0" height="0" aria-hidden>
          <filter id="noise" x="-10%" y="-20%" width="120%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.05 0.11" numOctaves="2" seed="7" />
            <feDisplacementMap in="SourceGraphic" scale="17" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
        <div className={s.pin}>
          <h2 id="why">Why we do this</h2>
          <p className={s.faults}>
            Good videos lose people to bad edits. The idea is strong, but the opening is{" "}
            <span className={s.slow}>slow</span>, the sound is <span className={s.rough}>rough</span> or the captions
            are{" "}
            <span className={s.small}>
              <span>too small to read</span>
            </span>
            . Most creators can see this. They just do not have the hours to fix it, so{" "}
            <span className={s.fixed}>we fix it for them.</span>
          </p>
          <p className={s.same}>
            We design logos, posters and wedding cards for the same reason. A channel, a shop and a wedding all need
            people who care how it turns out.
          </p>
        </div>
      </section>

      <section className={`paper ${s.how}`} aria-labelledby="how">
        <h2 id="how">How we work</h2>
        <ul>
          {habits.map(({ title, text }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={`amber section ${s.tools}`}>
        <h2>Our tools</h2>
        <p>
          We edit in <Tool app="premiere" />, grade colour in <Tool app="resolve" />, animate in{" "}
          <Tool app="afterEffects" /> and design in <Tool app="photoshop" />.
        </p>
      </section>

      <section className={`red section ${s.last}`}>
        <h2>See what we would do with your footage</h2>
        <div>
          <p className="lede">Send us one video. It is the quickest way to find out if we are right for your channel.</p>
          <Btn href="/contact#book">Book your edit</Btn>
        </div>
      </section>
    </Page>
  );
}
