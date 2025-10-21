import React from 'react';
import HeroSlider from '../Components/homeLayout/HeroSlider';
import ServicesCards from '../Components/homeLayout/ServicesCards';
import TipsSection from '../Components/homeLayout/TipsSection';
import ServiceDetailsPage from '../Components/homeLayout/ServiceDetailsPage';

const Home = () => {
    return (
        <div>
            {/* section 1 */}
            <HeroSlider></HeroSlider>
            {/* section 2 */}
            <ServicesCards></ServicesCards>
            {/* section 3 */}
            <TipsSection></TipsSection>
            {/* section 4  */}
            <ServiceDetailsPage></ServiceDetailsPage>
        </div>
    );
};

export default Home;