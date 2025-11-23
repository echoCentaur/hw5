import styles from "./styles.module.css";

import Spotify from "../../assets/icons/spotify.svg";
import Apple from "../../assets/icons/apple.svg";
import Google from "../../assets/icons/google.svg";
import XTwitter from "../../assets/icons/xtwitter.svg";

export default function Main() {
  return (
    <section className={styles.hero}>
      <div className={styles.frame}>
        <img src={Spotify} alt="Spotify" className={styles.spotifyIcon} />


        <h1 className={styles.title}>LIFE IS WASTED ON THE LIVING</h1>


        <div className={styles.copy}>
          <p className={styles.signinText}>Sign in</p>
          <p className={styles.withText}>with</p>
        </div>

        <div className={styles.pill}>
          <div className={`${styles.btn} ${styles.apple}`}  title="Sign in with Apple">
            <img src={Apple} alt="Apple" />
          </div>
          <div className={`${styles.btn} ${styles.google}`} title="Sign in with Google">
            <img src={Google} alt="Google" />
          </div>
          <div className={`${styles.btn} ${styles.twitter}`} title="Sign in with X/Twitter">
            <img src={XTwitter} alt="X / Twitter" />
          </div>
        </div>
      </div>
    </section>
  );
}
