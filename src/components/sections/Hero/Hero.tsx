import styles from './Hero.module.css';
import {heroTitle, heroContent} from '../../../content/Hero';
import Button from '../../Button/Button';

import background from '/images/hero-bg.png';

export default function Hero () {

    return (
        <section className={styles.section} id='home'>
        <img src={background} alt="Background" className={styles.background} />
            <div className={styles.inner}>
                <h3 className={styles.title}>{heroTitle.content}</h3>
                <p className={styles.paragraph}>{heroContent.content}</p>
                <Button variant="primary" size="large">CONTACTANOS</Button>
            </div>
        </section>
    )
}