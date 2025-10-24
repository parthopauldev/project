import React, { use } from 'react';
import ServiceCard from './ServiceCard';
let petPromise=fetch('/petData.json').then((result)=>result.json())

const ServicesCards = () => {
    let petData = use(petPromise)
  let updateData=petData.slice(0,6)
    return (
        <div>
<h2 className='text-4xl font-semibold text-primary mb-3 '>Popular Winter Care Services
</h2>
        <div className=' grid sm:grid-cols-2 md:grid-cols-3 place-items-center'>
            {
                updateData.map(data => <ServiceCard key={data.serviceId} data={data}></ServiceCard>)
            }
        </div>
            </div>
    );
};

export default ServicesCards;