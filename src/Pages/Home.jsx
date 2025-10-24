import React, { Suspense } from 'react';
import HeroSlider from '../Components/homeLayout/HeroSlider';
import ServicesCards from '../Components/homeLayout/ServicesCards';
import TipsSection from '../Components/homeLayout/WinterCareCard';
import ServiceDetailsPage from './ServiceDetailsPage';
import Loader from './Loader';
import PetExpert from '../Components/homeLayout/PetExpert';
import SuccessStories from '../Components/homeLayout/SuccessStories';

const Home = () => {
    return (
        <div className='space-y-[80px]'>
            {/* section 1 */}
            <section>

            <HeroSlider></HeroSlider>
            </section>
            {/* section 2 */}
            <section>

            <Suspense fallback={<Loader></Loader>}>
            <ServicesCards></ServicesCards>
            
            </Suspense>
            </section>
            {/* section 3 */}
            <section>

            <TipsSection></TipsSection>
            </section>
            {/* section 4  */}
            <section>

           <PetExpert></PetExpert>
            </section>
            {/* section 5  */}
            <section>
                <SuccessStories></SuccessStories>
            </section>
        </div>
    );
};

export default Home;