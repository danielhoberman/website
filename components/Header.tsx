import Link from 'next/link';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  return (
    <header className="header">
      <nav className="nav">
        <div className="nav-title-wrapper">
          <Link href="/" className="nav-title">
            Daniel Hoberman
          </Link>
        </div>
        <div className="nav-links">
          <Link href="/experience">Experience</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/writing">Writing</Link>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}

