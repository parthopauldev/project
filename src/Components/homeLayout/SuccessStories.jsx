
import React from 'react';
import { Link } from 'react-router';



const testimonials = [
    { 
        id: 1, 
        pet: 'Max (Golden Retriever)', 
        story: 'The grooming service was amazing! Max looks and smells fantastic. Highly recommend the deluxe package.', 
       
        service: 'Grooming' 
    },
    { 
        id: 2, 
        pet: 'Luna (Tabby Cat)', 
        story: 'Finding Luna was a miracle! The adoption process was smooth, and she fit right into our family.', 
        service: 'Adoption' 
    },
    { 
        id: 3, 
        pet: 'Rocky (Boxer)', 
        story: 'Rocky was a challenge, but the 4-week training program worked wonders. He’s much calmer now.', 
        service: 'Training' 
    },
];

const SuccessStories = () => {
    return (
        <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-4xl font-bold text-primary mb-4">
                    Happy Tails: Our Success Stories
                </h2>
                <p className="text-lg text-gray-600 mb-12">
                    Read how we’ve helped pets and their owners live their best lives.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map(story => (
                        <div key={story.id} className="bg-white p-6 rounded-lg shadow-xl hover:shadow-2xl transition duration-300">
                           
                            <p className="text-gray-700 italic mb-4">"{story.story}"</p>
                            <p className="font-semibold text-primary mb-5">{story.pet}</p>
                            <span className="text-sm border border-primary text-primary p-1 mt-2">{story.service}
                            </span>
                        </div>
                    ))}
                </div>
                
                <Link to="/" className="btn btn-primary mt-10">
                    See All Stories →
                </Link>
            </div>
        </section>
    );
};

export default SuccessStories;