
import React from 'react';

const WinterCareCard = () => { 
    
   
    const tipsData = [
        { icon: '🏠', title: 'Keep Pets Indoors', detail: 'If it\'s too cold for you, it\'s too cold for them. Bring animals inside during cold spells.' },
        { icon: '🧼', title: 'Protect Paws', detail: 'Wipe paws thoroughly after walks to remove salt and chemicals. Consider using booties or paw balm.' },
        { icon: '🌡️', title: 'Check the Engine', detail: 'Before starting your car, bang on the hood to scare away cats seeking warmth near the engine.' },
        { icon: '💧', title: 'Ensure Hydration', detail: 'Check water bowls frequently to ensure water is not frozen. Provide fresh, warm water.' },
        { icon: '🍎', title: 'Adjust Diet', detail: 'Outdoor pets may need a slight increase in food to generate energy for warmth. Consult your vet.' },
        { icon: '🚨', title: 'Beware of Antifreeze', detail: 'Clean up spills immediately. It is highly toxic but appealingly sweet to pets.' },
    ];

    return (
        <div>

        <h2 className="text-3xl font-extrabold text-primary  tracking-tight">
                    Winter Care Tips for Pets
                </h2>
        <div className="card w-full  bg-base-200 shadow-xl mx-auto my-8  border border-base-300">
            
       
            <div className="card-title p-6  text-primary-content rounded-t-xl flex items-center">
                <span className="text-3xl mr-3">❄️</span>
            </div>
            
          
            <div className="card-body p-6">
                
                <p className="text-lg text-gray-700 mb-4 font-medium">
                    Essential steps to keep your furry friends safe, warm, and healthy all season long.
                </p>
                
                <div className="space-y-4">
                    {tipsData.map((tip, index) => (
                        <div key={index} className="flex items-start p-3 bg-white rounded-lg shadow-sm border-l-4 border-primary">
                            <span className="text-2xl mr-3 mt-1 ">{tip.icon}</span>
                            <div>
                                <h4 className="font-bold text-lg text-primary">{tip.title}</h4>
                                <p className="text-sm text-gray-600">{tip.detail}</p>
                            </div>
                        </div>
                    ))}
                </div>

               
            </div>
        </div>
        </div>
    );
};

export default WinterCareCard;