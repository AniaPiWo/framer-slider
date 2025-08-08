
import { MdMenu } from "react-icons/md";
import { FaApple, FaRegUser } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { NavbarData } from "../data/MockData";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import styles from "./Navbar.module.scss";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  
  return (
    <nav className={styles.navbar}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className={styles.container}
      >
        {/* logo section */}
        <div className={styles.logo}>
          <FaApple />
          AirPods Max
        </div>
        {/* Menu section */}
        <div className={styles.menu}>
          <ul>
            {NavbarData.map((item) => {
              return (
                <li key={item.id}>
                  <a
                    href={item.link}
                    className={""}
                  >
                    {item.title}
                  </a>
                </li>
              );
            })}
            <button className={styles.userButton}>
              <FaRegUser />
            </button>
          </ul>
        </div>

        {/* Hamburger menu section */}
        <div className={styles.hamburgerMenu} onClick={toggleMenu}>
          {isMenuOpen ? <IoClose className={styles.menuIcon} /> : <MdMenu className={styles.menuIcon} />}
        </div>
        
        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              className={styles.mobileMenu}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
            >
              <ul>
                {NavbarData.map((item) => (
                  <motion.li 
                    key={item.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: item.id * 0.1 }}
                  >
                    <a href={item.link}>{item.title}</a>
                  </motion.li>
                ))}
                <motion.li
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: NavbarData.length * 0.1 }}
                >
                  <button className={styles.mobileUserButton}>
                    <FaRegUser />
                    <span>Konto</span>
                  </button>
                </motion.li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </nav>
  );
};

export default Navbar;
