
import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span className="footer__mark">{profile.mark}</span>
        <p>
          © {new Date().getFullYear()} {profile.name} — Business Solution Consultant.
        </p>
        <a href="#hero" className="footer__top">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
