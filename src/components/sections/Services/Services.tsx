import styles from './Services.module.css';
import ServiceCard from '../../ServiceCard/ServiceCard';

import { servicesContent } from '../../../content/Services';

export default function Services () {

    return (
        <section className={styles.section}>
            <div className={styles.inner}>
                {servicesContent.map((service) => 
                    <ServiceCard key={service.title} title={service.title} icon={`/images/icons/${service.icon}`} />)}
            </div>
        </section>
    )

}