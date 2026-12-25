import Link from "next/link";

export function Btn({ href, children }: { href: string; children: string }) {
  return (
    <Link href={href} className="btn">
      <span>{children}</span>
      <i aria-hidden />
    </Link>
  );
}
