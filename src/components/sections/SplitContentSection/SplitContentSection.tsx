import styles from './SplitContentSection.module.css';
import { splitSectionContent, splitSectionImage } from '../../../content/SplitContentSection';

export default function SplitContentSection() {

    return (
        <section className={styles.section}>
            
                <img src={`/images/${splitSectionImage}`} alt="Background" className={styles.background} />
            
            <div className={styles.inner}>
                {splitSectionContent.map((block, index)=>
                <div className={styles.block}>
                    <h3 className={styles.title}  key={block.title}>{block.title}</h3>
                    <p className={styles.text}  key={`splitContent${index}`}>{block.text}</p>
                </div>                
                )}
            </div>
        </section>

    )
}