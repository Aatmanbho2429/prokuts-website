import type { Metadata } from "next";
import { Booking } from "@/components/booking";
import { Faq } from "@/components/faq";
import { Page } from "@/components/page";
import { site } from "@/site";
import s from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact ProKuts | Book Your Video Edit or Design",
  description:
    "Tell us what you need and share your files. We edit YouTube and wedding videos and design logos, cards, posters, ad posts and websites.",
};

const steps = [
  {
    title: "We check your files.",
    text: "If a link does not open or a clip is missing, we tell you straight away.",
  },
  {
    title: "We confirm the price and date.",
    text: "YouTube edits are ₹2,500 per video. For everything else we send you a fixed price.",
  },
  {
    title: "We do the work.",
    text: "You get the first version on the date we agreed.",
  },
];

const questions = [
  {
    q: "What is the best way to send large video files?",
    a: "Upload the original files to Google Drive or Dropbox and paste the link in the form. Please do not send clips as WhatsApp videos, because WhatsApp shrinks them and the quality drops.",
  },
  {
    q: "Will you keep my footage private?",
    a: "Yes. We use your files only for your project and never share them without asking you.",
  },
  {
    q: "When do I pay?",
    a: "Not when you fill in the form. We tell you the price first, then send you the payment details.",
  },
];

export default function Contact() {
  return (
    <Page>
      <Booking>
        <h1 className="title">Book your edit or design</h1>
        <p className="lede">
          Tell us what you need and share a link to your files. We reply with a price and a delivery date, and then we
          get to work.
        </p>
      </Booking>

      <section className={`ink section ${s.next}`}>
        <h2>What happens next</h2>
        <ol>
          {steps.map(({ title, text }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={`amber section ${s.talk}`}>
        <h2>Talk to us</h2>
        <p className="lede">Prefer to talk first? Message us on WhatsApp.</p>
        <a href={site.whatsapp} className={s.number}>
          <span className="sr-only">WhatsApp: </span>
          {site.phone}
        </a>
        <address>
          <p>
            <b>Email</b>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <p>
            <b>Instagram</b>
            {site.instagram}
          </p>
          <p>
            <b>YouTube</b>
            {site.youtube}
          </p>
          <p>
            <b>Address</b>
            {site.address}
          </p>
        </address>
      </section>

      <Faq title="Before you send your files" items={questions} />
    </Page>
  );
}
