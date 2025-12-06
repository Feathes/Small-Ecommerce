import { motion } from "framer-motion";

 const About=()=> {
  const sectionAnim = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const leftAnim = {
    hidden: { opacity: 0, x: -60 },
    show: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  };

  const rightAnim = {
    hidden: { opacity: 0, x: 60 },
    show: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  };

  return (
    <div className="about-main">
      {/* Title */}
      <motion.div
        variants={sectionAnim}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="about-title-box"
      >
        <h1 className="about-title">About Us</h1>
        <p className="about-subtitle">Welcome to MyStore.</p>
      </motion.div>

      {/* Section 1 */}
      <motion.div
        variants={leftAnim}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="about-section"
      >
        <img
          src="https://images.pexels.com/photos/3018845/pexels-photo-3018845.jpeg"
          className="about-image"
        />
        <div className="about-text">
          <h2>Who We Are</h2>
          <p>
            We bring the best products with trust, quality and customer value.
          </p>
        </div>
      </motion.div>

      {/* Section 2 */}
      <motion.div
        variants={rightAnim}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="about-section reverse"
      >
        <img
          src="https://images.pexels.com/photos/4202325/pexels-photo-4202325.jpeg"
          className="about-image"
        />
        <div className="about-text">
          <h2>Our Mission</h2>
          <p>
            We focus on customer satisfaction, best service and premium support.
          </p>
        </div>
      </motion.div>

      {/* Features */}
      <motion.div
        variants={sectionAnim}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="about-features"
      >
        {["Fast Delivery", "Premium Quality", "Trusted", "Support", "Best Prices"].map(
          (t, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }} className="feature-box">
              {i + 1}. {t}
            </motion.div>
          )
        )}
      </motion.div>
    </div>
  );
}
export default About
