import React from 'react';

const PetExpert = () => {
    
   
    const experts = [
        {
            id: 1,
            name: "Dr. Evelyn Reed",
            specialty: "Internal Medicine & Surgery",
            experience: "15 Years Experience",
            description: "A specialist in complex internal disorders and advanced soft-tissue surgery, dedicated to personalized patient care."
        },
        {
            id: 2,
            name: "Dr. Marcus Chen",
            specialty: "Preventative & Wellness Care",
            experience: "10 Years Experience",
            description: "Focuses on proactive health strategies, nutrition, and behavior consultation for cats and dogs of all ages."
        },
        {
            id: 3,
            name: "Dr. Sarah Kim",
            specialty: "Exotic & Small Mammal Care",
            experience: "8 Years Experience",
            description: "Our expert in pocket pets, birds, and reptiles, ensuring specialized care for unique companions."
        },
    ];

    return (
        <section className="py-12 px-4 bg-gray-50 ">
            <div className="max-w-6xl mx-auto">
                
            
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-extrabold text-primary mb-2">
                        Meet Our Expert Vets 
                    </h1>
                    <p className="text-lg text-gray-500">
                        Leaders in veterinary medicine, committed to your pet's health and happiness.
                    </p>
                </div>

             
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {experts.map((expert) => (
                      
                        <div key={expert.id} className="card bg-white shadow-xl  ">
                            
                         
                            <div className="px-10 pt-10 ">
                                <img 
                                    src={expert.image} 
                                    alt=''
                                    className="rounded-full mx-auto w-32 h-32 object-cover border-4 border-primary"
                                   
                                />
                            </div>
                            
                            <div className="card-body items-center text-center p-6">
                                
                              
                                <h2 className="card-title text-2xl font-bold text-primary">{expert.name}</h2>
                                <p className="text-sm text-gray-500 mb-2">{expert.experience}</p>
                                
                              
                                <div className="badge badge-lg badge-secondary bg-primary font-semibold text-white mb-3">
                                    {expert.specialty}
                                </div>

                               
                                <p className="text-gray-600 mb-4 h-16 ">{expert.description}</p>
                                
                              
                                <div className="card-actions">
                                    <button className="btn btn-sm border-primary text-primary btn-primary btn-outline">
                                        Book Consultation
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PetExpert;