import type { Metadata } from "next";
import { apps, type App } from "@/components/apps";
import { Btn } from "@/components/btn";
import { Faq } from "@/components/faq";
import { Page } from "@/components/page";
import { Play } from "@/components/play";
import { scenes } from "@/components/scenes/scenes";
import { ServiceBar } from "@/components/service-bar";
import { services } from "@/services";
import s from "./services.module.css";

export const metadata: Metadata = {
  title: "Video Editing, Logo and Wedding Card Design | ProKuts",
  description:
    "We edit YouTube and wedding videos and design logos, banners, posters, ad posts, wedding cards, animated videos and websites. See what you get.",
};

const software: { app: App; does: string }[] = [
  { app: "premiere", does: "we cut and put together every video here." },
  { app: "resolve", does: "we match and grade the colours here." },
  { app: "afterEffects", does: "we make titles, motion graphics and animation here." },
  { app: "photoshop", does: "we design logos, posters, banners, cards and ad posts here." },
];

const questions = [
  {
    q: "Can you do more than one thing for me?",
    a: "Yes. Choose as many services as you need in the booking form. If your channel is new, we can design your logo and banner and edit your first video together.",
  },
  {
    q: "Can you make a shadi ka card design in Hindi?",
    a: "Yes. Send us the wording in Hindi, or in the language your family uses, and we design the card around it.",
  },
  {
    q: "Do you print the cards and banners?",
    a: "We design them and send you a print-ready file that any printer can use.",
  },
  {
    q: "I live in another city. Can you still work with me?",
    a: "Yes. You send us your files online and we send back the finished work online, so you can book from anywhere in India.",
  },
];

export default function Services() {
  return (
    <Page>
      <header className={`paper section ${s.top}`}>
        <h1 className="title">
          <span className="sr-only">Video editing, design and animation services</span>
          <span aria-hidden>
            Video <span className={s.editing} data-text="editing," /> <span className={s.design}>design</span> and{" "}
            <span className={s.animation}>
              {[..."animation"].map((letter, i) => (
                <span
                  key={i}
                  style={{
                    animationDelay: `${1300 + i * 62 - i * i * 2}ms`,
                    ["--up" as string]: `${(-0.12 - 0.16 * Math.sin((i / 8) * Math.PI)).toFixed(2)}em`,
                  }}
                >
                  {letter}
                </span>
              ))}
            </span>{" "}
            services
          </span>
        </h1>
        <p className="lede">
          We do the editing, the designing and the animating. You send us the footage or the idea, and we send back the
          finished work.
        </p>
      </header>

      <div className={s.all}>
        {services.map(({ id, heading, tagline, body, gets, price, apps: used }) => {
          const { Scene, bg } = scenes[id];
          return (
            <section key={id} id={id} className={s.service} data-id={id} style={{ background: bg }}>
              <Play className={s.art}>
                <Scene />
              </Play>
              <div className={s.words}>
                <h2>{heading}</h2>
                <p className={s.tagline}>{tagline}</p>
                {body.map((text) => (
                  <p key={text.slice(0, 20)}>{text}</p>
                ))}
                <h3>What you get</h3>
                <ul>
                  {gets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {price && <p className={s.cost}>Price: {price}</p>}
                <div className={s.made}>
                  <h3>Made with</h3>
                  <ul>
                    {used.map((app) => (
                      <li key={app}>
                        {apps[app].logo}
                        {apps[app].name}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          );
        })}
        <ServiceBar />
      </div>

      <section className={`paper section ${s.prices}`}>
        <h2>Prices</h2>
        <p>
          YouTube video editing is <strong>₹2,500 per video.</strong> For everything else, tell us what you need and we
          send you a fixed price before we start.
        </p>
      </section>

      <section className={`ink section ${s.software}`}>
        <h2>The software we use</h2>
        <ul>
          {software.map(({ app, does }) => (
            <li key={app}>
              {apps[app].logo}
              <p>
                <strong>{apps[app].name}:</strong> {does}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <Faq title="Questions about our services" items={questions} />

      <section className={`red section ${s.ask}`}>
        <h2>Not sure which service you need?</h2>
        <div>
          <p className="lede">Tell us what you are making. We will tell you what it needs and what you can skip.</p>
          <Btn href="/contact#book">Ask us</Btn>
        </div>
      </section>
    </Page>
  );
}
