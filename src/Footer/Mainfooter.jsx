import React from 'react'

const Mainfooter = () => {
  return (
    // <!-- FOOTER SECTION -->
<footer className="footer">

  <div className="footer-container">

    {/* <!-- Brand / About --> */}
    <div className="footer-section">
      <h2 className="footer-logo">MyStore</h2>
      <p className="footer-about">
        Your one-stop destination for beauty, food, and lifestyle products.
      </p>
    </div>

    {/* <!-- Quick Links --> */}
    <div className="footer-section">
      <h3 className="footer-title">Quick Links</h3>
      <ul className="footer-links">
        <li><a href="#">Home</a></li>
        <li><a href="#">Products</a></li>
        <li><a href="#">Cart</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
    </div>

    {/* <!-- Customer Service --> */}
    <div className="footer-section">
      <h3 className="footer-title">Customer Service</h3>
      <ul className="footer-links">
        <li><a href="#">Track Order</a></li>
        <li><a href="#">Returns</a></li>
        <li><a href="#">Shipping Info</a></li>
        <li><a href="#">Support</a></li>
      </ul>
    </div>

    {/* <!-- Social Media --> */}
    <div className="footer-section">
      <h3 className="footer-title">Follow Us</h3>
      <div className="social-icons">
        <a href="#">📘</a>
        <a href="#">🐦</a>
        <a href="#">📸</a>
        <a href="#">▶️</a>
      </div>
    </div>

  </div>

  <div className="footer-bottom">
    © 2025 MyStore — All rights reserved.
  </div>

</footer>

  )
}

export default Mainfooter