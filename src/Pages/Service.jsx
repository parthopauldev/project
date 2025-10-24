import React, { Suspense } from 'react';
import ServicesCards from '../Components/homeLayout/ServicesCards';
import Loader from './Loader';
import AllServiceCard from '../Components/serviceLayout/AllServiceCards';
import BookServiceForm from '../Components/serviceLayout/BookServiceForm';
import { Navigate } from 'react-router';

const Service = () => {
   
    return (
        <div>
            {/* Cards section  */}
            <section>
                <Suspense fallback={<Loader></Loader>}>
                  <AllServiceCard></AllServiceCard>
                </Suspense>
            </section>
            {/* book service section */}
            <section>
<BookServiceForm></BookServiceForm>
            </section>
        </div>
    );
};

export default Service;