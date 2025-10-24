import React from 'react';
import { Link } from 'react-router';

const ServiceCard = ({ data }) => {
  
    const { 
        serviceId,
        serviceName, 
        price, 
        rating, 
        description, 
        image, 
        category 
    } = data;

    return (
      
        <div className="card max-w-[400px] bg-base-300 p-3  m-4">
            
          
            <div className="h-48">
                <img   src={image}   alt='' className="w-full h-full object-cover rounded-xl"  />
            </div>
            
            <div className="card-body p-5">
                
               
                <div className="flex justify-between items-start mb-2">
                    <h2 className="card-title text-lg font-bold">
                        {serviceName}
                    </h2>
                    <p className="text-xl font-extrabold text-primary ml-4">${price}</p>
                </div>

                
                <div className="flex justify-between items-center text-sm text-gray-500 mb-3">
                    <div className="">{category}</div>
                    <p className="flex items-center gap-1 font-semibold ">
                        <span className="text-lg">⭐</span> {rating}
                    </p>
                </div>
                
                
                <p className="text-sm text-gray-600 mb-4 ">{description}</p>
                
              
                <div className="card-actions justify-end">
                  
                    <Link to={`/service/${serviceId}`} className="btn btn-primary hover:bg-transparent hover:border-primary hover:text-primary btn-sm ">
                        View Details
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ServiceCard;