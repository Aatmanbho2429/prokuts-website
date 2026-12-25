import Link from "next/link";
import { site } from "@/site";
import TextPressure from "./react-bits/TextPressure";
import s from "./footer.module.css";

export function Footer() {
  return (
    <footer className={`ink ${s.footer}`}>
      <div className={s.top}>
        <p className="lede">ProKuts is a video editing and design studio in India. You shoot. We Kut.</p>
        <nav aria-label="Footer">
          <Link href="/">Home</Link>
          <Link href="/services">Services</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <address>
          <a href={site.whatsapp}>WhatsApp: {site.phone}</a>
          <a href={`mailto:${site.email}`}>Email: {site.email}</a>
          <span>{site.address}</span>
        </address>
      </div>
      <div className={s.word}>
        <TextPressure text="ProKuts" fontFamily="var(--font-anek)" italic={false} radius={0.72} smoothing={0.35} />
      </div>
      <p className={s.end}>© ProKuts. All rights reserved.</p>
    </footer>
  );
}
