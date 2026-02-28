import styles from './About.module.css';
import aboutContent from '../../../content/About';

export default function About () {

    return (
        <section className={styles.section} id='about'>
            <div className={styles.inner}>
                <img src={`/logos/${aboutContent.logo}`} alt="Logo" className={styles.logo} />
                {aboutContent.paragraphs.map((p, index) => 
                    <p key={index} className={styles.paragraph}>{p}</p>)}
            </div>
        </section>
    )

}