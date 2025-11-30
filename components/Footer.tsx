export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <p>&copy; {currentYear} Daniel Hoberman. All rights reserved.</p>
      <div className="footer-decoration">
        <span className="sketch-star">✦</span>
        <span className="sketch-star">✦</span>
        <span className="sketch-star">✦</span>
      </div>
    </footer>
  );
}

