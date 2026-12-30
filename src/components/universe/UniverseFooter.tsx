import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const links = [
  { href: '/portfolio', label: 'Sandy Coder Portfolio' },
  { href: '/binary-language-hub', label: 'Binary Language Hub' },
  { href: '/projects', label: 'Projects' },
  { href: '/games', label: 'Games' },
  { href: '/tools', label: 'Tools' },
  { href: '/services', label: 'Services' },
  { href: '/track-order', label: 'Track an order' },
  { href: '/learning', label: 'Learning' },
  { href: '/articles', label: 'Articles' },
  { href: '/experiments', label: 'Experiments' },
];

export function UniverseFooter() {
  return (
    <footer className="universe-footer">
      <div className="universe-footer-inner">
        <div className="universe-footer-top">
          <div>
            <Link href="/" className="universe-brand universe-footer-brand">
              <Image src="/icon.svg" alt="" width={38} height={38} />
              <span className="universe-brand-copy">
                <strong>SANDY DIGITAL HUB</strong>
                <small>EXPLORE BEYOND ORDINARY</small>
              </span>
            </Link>
            <p className="universe-footer-note">Built a little at a time by Sandeep.</p>
          </div>
          <Link href="/contact" className="universe-footer-cta">Come say hello <ArrowUpRight size={15} /></Link>
        </div>
        <div className="universe-footer-links">
          <nav aria-label="Footer navigation">
            {links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
          </nav>
          <nav aria-label="Social and legal links">
            <a href="https://github.com/SandeepCoder09" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={12} /></a>
            <Link href="/contact">Contact</Link>
            <Link href="/login">Log in</Link>
            <Link href="/signup">Sign up</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </nav>
        </div>
        <div className="universe-footer-bottom">
          <span>© {new Date().getFullYear()} SANDY DIGITAL HUB</span>
          <span>Thanks for stopping by.</span>
        </div>
      </div>
    </footer>
  );
}
