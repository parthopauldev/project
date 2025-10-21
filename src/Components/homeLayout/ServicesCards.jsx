import React, { use } from 'react';
import ServiceCard from './ServiceCard';
let petPromise=fetch('/petData.json').then((result)=>result.json())

const ServicesCards = () => {
    let petData=use(petPromise)
    return (
        <div className=' grid grid-cols-2'>
            {
                petData.map(data => <ServiceCard key={data.serviceId} data={data}></ServiceCard>)
          }
        </div>
    );
};

export default ServicesCards;