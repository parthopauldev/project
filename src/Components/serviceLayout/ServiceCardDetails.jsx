import React, { useEffect, useState } from 'react';
import { Link, useLoaderData, useParams } from 'react-router';
import BookServiceForm from './BookServiceForm';

const ServiceCardDetails = () => {
    let [petDetail,setPetDetail]=useState({})
    let { id } = useParams();
    let data = useLoaderData();
    console.log(data,id);
    useEffect(( ) => {
          let newPetDetail = data.find((item) => item.serviceId == id)
        setPetDetail(newPetDetail)
    },[data,id])
    const { 
serviceId,
serviceName, 
price, 
rating, 
description, 
image, 
category 
} = petDetail;
    return (
        <div>

 
      
        <div className="card w-2/3 bg-base-300 mx-auto  m-4">
            
          
            <div className="h-48">
                <img  src={image}   alt='' className="w-full h-full object-cover"  />
            </div>
            
            <div className="card-body p-5">
                
               
                <div className="flex justify-between items-start mb-2">
                    <h2 className="card-title text-lg font-bold text-gray-800">
                        {serviceName}
                    </h2>
                    <p className="text-xl font-extrabold text-success ml-4">${price}</p>
                </div>

                
                <div className="flex justify-between items-center text-sm text-gray-500 mb-3">
                    <div className="">{category}</div>
                    <p className="flex items-center gap-1 font-semibold ">
                        <span className="text-lg">⭐</span> {rating}
                    </p>
                </div>
                
                
                <p className="text-sm text-gray-600 mb-4 ">{description}</p>
                
              
                <div className="card-actions justify-end">
                  
                    <Link to={`/service/${serviceId}`} className="btn btn-primary btn-sm">
                        View Details
                    </Link>
                </div>
            </div>
        </div>
  <BookServiceForm></BookServiceForm>
        </div>
    );
};

export default ServiceCardDetails;