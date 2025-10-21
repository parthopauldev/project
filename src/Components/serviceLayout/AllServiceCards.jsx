import React, { use } from 'react';
import ServiceCard from '../homeLayout/ServiceCard';

let petPromise=fetch('/petData.json').then((result)=>result.json())

const AllServiceCard = () => {
    let petData = use(petPromise)
    
    return (
        <div>
<h2 className='text-3xl font-semibold'>Popular Winter Care Services
</h2>
        <div className=' grid grid-cols-3 place-items-center'>
            {
                petData.map(data => <ServiceCard key={data.serviceId} data={data}></ServiceCard>)
            }
        </div>
            </div>
    );
};

export default AllServiceCard;