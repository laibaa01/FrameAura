export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-column brand-info">
          <h2 className="footer-logo">FrameAura</h2>
          <p>Premium quality custom frames designed to preserve your most precious memories. Quality you can trust.</p>
          <div className="social-links">
            <a href="javascript:void(0)"><i className="fab fa-facebook-f"></i></a>
            <a href="javascript:void(0)"><i className="fab fa-instagram"></i></a>
            <a href="javascript:void(0)"><i className="fab fa-pinterest-p"></i></a>
          </div>
        </div>

        <div className="footer-column">
          <h3>Explore</h3>
          <ul>
            <li><a href="javascript:void(0)">Our Story</a></li>
            <li><a href="javascript:void(0)">Collections</a></li>
            <li><a href="javascript:void(0)">Membership</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Support</h3>
          <ul>
            <li><a href="javascript:void(0)">Help Center</a></li>
            <li><a href="javascript:void(0)">Shipping Info</a></li>
            <li><a href="javascript:void(0)">Returns</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Policies</h3>
          <ul>
            <li><a href="javascript:void(0)">Privacy Policy</a></li>
            <li><a href="javascript:void(0)">Terms of Use</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2025 FrameAura. All rights reserved.</p>
      </div>
    </footer>
  );
}
