import styles from "./style.module.scss";
import { translate } from "../../anim";
import { motion } from "motion/react";
import Link from "next/link";

export default function Footer() {
  return (
    <div className={styles.footer}>
      <ul>
        <motion.li
          custom={[0.3, 0]}
          variants={translate}
          initial="initial"
          animate="enter"
          exit="exit"
        >
          <span>Role:</span> AI/ML &amp; Full-Stack Engineer
        </motion.li>
      </ul>
      <ul>
        <motion.li
          custom={[0.3, 0]}
          variants={translate}
          initial="initial"
          animate="enter"
          exit="exit"
        >
          <span>Education:</span> B.Tech CSE · VIT (8.68 CGPA)
        </motion.li>
      </ul>
      <ul>
        <motion.li
          custom={[0.3, 0]}
          variants={translate}
          initial="initial"
          animate="enter"
          exit="exit"
        >
          <span>Location:</span> Bhopal, India
        </motion.li>
      </ul>
      <ul>
        <motion.li
          custom={[0.3, 0]}
          variants={translate}
          initial="initial"
          animate="enter"
          exit="exit"
        >
          <Link href="/resume" className="hover:underline">
            Résumé
          </Link>
        </motion.li>
        <motion.li
          custom={[0.3, 0]}
          variants={translate}
          initial="initial"
          animate="enter"
          exit="exit"
        >
          <Link href="/blogs" className="hover:underline">
            Blogs
          </Link>
        </motion.li>
      </ul>
    </div>
  );
}
