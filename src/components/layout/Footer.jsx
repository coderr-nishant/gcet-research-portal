import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div>
          <h3>GCET Research Portal</h3>
          <p>
            Centralized platform for discovering and managing
            research equipment, laboratories and facilities.
          </p>
        </div>

        <div className="footer-info">
          <h4>Quick Links</h4>
          <a href="/">Home</a>
          <a href="/equipment">Equipment</a>
          <a href="/laboratories">Laboratories</a>
          <a href="/booking">Booking</a>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} GCET Research Portal. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;