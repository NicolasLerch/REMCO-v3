import Header from '../../sections/Header/Header';
import Hero from '../../sections/Hero/Hero';
import About from '../../sections/About/About';
import Services from '../../sections/Services/Services';
import SplitContentSection from '../../sections/SplitContentSection/SplitContentSection';

export default function Home () {
    return (
        <div>
            <Header />
            <Hero />
            <About />
            <Services />
            <SplitContentSection />
            <Services />
        </div>
    )
}