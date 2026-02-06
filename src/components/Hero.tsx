import './Hero.scss';
import heroDesktop from '../assets/image-hero-desktop.png';
import heroMobile from '../assets/image-hero-mobile.png';
import clientDatabiz from '../assets/client-databiz.svg';
import clientAudiophile from '../assets/client-audiophile.svg';
import clientMeet from '../assets/client-meet.svg';
import clientMaker from '../assets/client-maker.svg';

export const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-content">
                <h1>Make remote work</h1>
                <p>
                    Get your team in sync, no matter your location. Streamline processes,
                    create team rituals, and watch productivity soar.
                </p>
                <button className="learn-more-btn">Learn more</button>

                <div className="clients">
                    <img src={clientDatabiz} alt="databiz" />
                    <img src={clientAudiophile} alt="audiophile" />
                    <img src={clientMeet} alt="meet" />
                    <img src={clientMaker} alt="maker" />
                </div>
            </div>

            <div className="hero-image">
                <picture>
                    <source media="(max-width: 800px)" srcSet={heroMobile} />
                    <img src={heroDesktop} alt="Hero" />
                </picture>
            </div>
        </section>
    );
};
