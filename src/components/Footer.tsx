import Link from "next/link";
import { Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link
            className="brand brand-light"
            href="/"
            aria-label="Tattvam Ayurveda home"
          >
            <span className="brand-mark">T</span>
            <span>
              <strong>TATTVAM</strong>
              <small>AYURVEDA</small>
            </span>
          </Link>
          <p>
            Personalised Ayurvedic care, traditional therapies and conscious
            living guidance.
          </p>
          <div className="motto">Home for Healing</div>
        </div>
        <div>
          <h3>Explore</h3>
          <Link href="/ayurveda">Ayurveda</Link>
          <Link href="/panchakarma">Panchakarma</Link>
          <Link href="/pranic-healing">Pranic Healing</Link>
          <Link href="/conscious-living">Conscious Living</Link>
        </div>
        <div>
          <h3>Care</h3>
          <Link href="/services">Services & Packages</Link>
          <Link href="/founders">Our Founders</Link>
          <Link href="/contact">Book Appointment</Link>
        </div>
        <div>
          <h3>Connect</h3>
          <a href="mailto:contact@tattvamhealthcare.com">
            <Mail size={16} /> contact@tattvamhealthcare.com
          </a>
          <a
            href="https://wa.me/919999999999"
            target="_blank"
            rel="noreferrer"
          >
            <Phone size={16} /> WhatsApp Consultation
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 Tattvam Ayurveda</span>
        <span>Demo website · Contact details are placeholders</span>
      </div>
    </footer>
  );
}
