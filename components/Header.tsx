import Link from 'next/link';
import ThemeToggle from './ThemeToggle';
import RocketIcon from './RocketIcon';
import Countdown from './Countdown';

export default function Header() {
  return (
    <header className="header">
      <nav className="nav">
        <div className="nav-title-wrapper">
          <RocketIcon />
          <Link href="/" className="nav-title">
            Daniel Hoberman
          </Link>
        </div>
        <div className="nav-links">
          <Link href="/experience">Experience</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/blog">Blog</Link>
          <ThemeToggle />
        </div>
      </nav>
      <div className="countdown-wrapper">
        <Countdown />
      </div>
    </header>
  );
}

