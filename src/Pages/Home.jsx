import React, { Suspense } from 'react';
import HeroSlider from '../Components/homeLayout/HeroSlider';
import ServicesCards from '../Components/homeLayout/ServicesCards';
import TipsSection from '../Components/homeLayout/TipsSection';
import ServiceDetailsPage from '../Components/homeLayout/ServiceDetailsPage';
import Loader from './Loader';

const Home = () => {
    return (
        <div>
            {/* section 1 */}
            <HeroSlider></HeroSlider>
            {/* section 2 */}
            <Suspense fallback={<Loader></Loader>}>
            <ServicesCards></ServicesCards>
            
            </Suspense>
            {/* section 3 */}
            <TipsSection></TipsSection>
            {/* section 4  */}
            <ServiceDetailsPage></ServiceDetailsPage>
        </div>
    );
};

export default Home;