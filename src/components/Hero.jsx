import { useState, useEffect } from "react";
import Navbar from "./Navbar";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import { FaMessage } from "react-icons/fa6";
import { HeadphoneData } from "../data/MockData";
import { motion, AnimatePresence, easeInOut } from "framer-motion";
import { SlideRight } from "../utility/animation";
import styles from "./Hero.module.scss";

const Hero = () => {
  const [activeData, setActiveData] = useState(HeadphoneData[0]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % HeadphoneData.length);
    }, 5000); // change every 3 seconds

    return () => clearInterval(interval); // cleanup interval on component unmount
  }, [currentIndex]);

  useEffect(() => {
    setActiveData(HeadphoneData[currentIndex]);
  }, [currentIndex]);

  return (
    <motion.section
      initial={{
        backgroundImage: `radial-gradient(circle, ${activeData.bgColor} 0%, ${activeData.bgColor} 0%)`,
      }}
      animate={{
        backgroundImage: `radial-gradient(circle, ${activeData.bgColor}aa 0%, ${activeData.bgColor} 70%)`,
      }}
      transition={{ duration: 0.8 }}
      className={styles.hero}
    >
      <Navbar />
      <div className={styles.container}>
        {/* headphone info section */}
        <div className={styles.infoSection}>
          <div className={styles.contentWrapper}>
            <AnimatePresence mode="wait">
              <motion.h1
                key={activeData.id}
                variants={SlideRight(0.2)}
                initial="hidden"
                animate="show"
                exit="exit"
                className={styles.title}
              >
                {activeData.title}
              </motion.h1>
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.p
                key={activeData.id}
                variants={SlideRight(0.4)}
                initial="hidden"
                animate="show"
                exit="exit"
                className={styles.subtitle}
              >
                {activeData.subtitle}
              </motion.p>
            </AnimatePresence>
            <motion.p
              key={activeData.id}
              variants={SlideRight(0.6)}
              initial="hidden"
              animate="show"
              exit="exit"
              className={styles.price}
            >
              {activeData.price}
            </motion.p>
            {/* social icons section */}
            <div className={styles.socialIcons}>
              <FaInstagram className={styles.icon} />
              <FaFacebook className={styles.icon} />
              <FaTwitter className={styles.icon} />
            </div>
          </div>
        </div>
        {/* headphone Img section */}
        <div className={styles.imgSection}>
          <AnimatePresence mode="wait">
            <motion.img
              key={activeData.id}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, ease: easeInOut, delay: 0 }}
              exit={{ opacity: 0, x: -100 }}
              src={activeData.image}
              alt=""
              className={styles.productImage}
            />
          </AnimatePresence>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeData.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, ease: easeInOut, delay: 0 }}
              exit={{ opacity: 0 }}
              className={styles.modelText}
            >
              {activeData.modal}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* chat icon section */}
        <div className={styles.chatIcon}>
          <FaMessage />
        </div>
      </div>
    </motion.section>
  );
};

export default Hero;
