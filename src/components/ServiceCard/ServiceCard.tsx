import styles from './ServiceCard.module.css';

interface ServiceCardProps {
    title: string;
    icon: string;
}

export default function ServiceCard ({title, icon}: ServiceCardProps) {

    return (
        <div className={styles.card}>
            <img src={icon} alt={`${title} icon`} className={styles.icon} />
            <p className={styles.title}>{title}</p>        
        </div>
    )
}