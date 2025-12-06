import { motion } from "framer-motion";

export default function Contact() {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const leftAnim = {
    hidden: { opacity: 0, x: -60 },
    show: { opacity: 1, x: 0, transition: { duration: 0.6 } }
  };

  const rightAnim = {
    hidden: { opacity: 0, x: 60 },
    show: { opacity: 1, x: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="contact-wrapper">

      {/* Title */}
      <motion.h1
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="contact-title"
      >
        Contact Us
      </motion.h1>

      <div className="contact-container">

        {/* Left Info */}
        <motion.div
          variants={leftAnim}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="contact-left"
        >
          <h2>Get in Touch</h2>
          <p>We are here to help and answer any questions.</p>

          <div className="info-box">
            <strong>Email:</strong>
            <span>help@mystore.com</span>
          </div>

          <div className="info-box">
            <strong>Phone:</strong>
            <span>+91 9123456789</span>
          </div>

          <div className="info-box">
            <strong>Address:</strong>
            <span>Delhi, India</span>
          </div>
        </motion.div>

        {/* Right Form */}
        <motion.div
          variants={rightAnim}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="contact-right"
        >
          <h2>Send a Message</h2>

          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="5"></textarea>
            <button type="submit">Send Message</button>
          </form>
        </motion.div>

      </div>
    </div>
  );
}
