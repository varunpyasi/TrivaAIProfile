import { Mail, Phone } from 'lucide-react';

import { brandAlt, contact, navigation } from '@/lib/site-content';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand"><div className="footer-logo-wrap"><img className="footer-logo footer-logo-light" src="/triva-ai-logo-horizontal-light.png" alt={brandAlt} /><img className="footer-logo footer-logo-dark" src="/triva-ai-logo-horizontal-dark.png" alt={brandAlt} /></div><p>Building embodied intelligence that can see, think, communicate, and act.</p></div>
        <div className="footer-column"><span>Explore</span>{navigation.slice(1).map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</div>
        <div className="footer-column footer-contact"><span>Contact</span><div className="masked-contact"><Mail aria-hidden="true" />{contact.emailDisplay}</div><div className="masked-contact"><Phone aria-hidden="true" />{contact.phoneDisplay}</div></div>
      </div>
      <div className="footer-bottom"><p>TRIVA AI © 2026</p><p>Tactical Robotic Intelligence &amp; Vision Assistant</p><p>See. Think. Act.</p></div>
    </footer>
  );
}
