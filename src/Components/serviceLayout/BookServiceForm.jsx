import React from 'react';
import { toast } from 'react-toastify';

const BookServiceForm = () => {
    let handleBook = (e) => {
        e.preventDefault()
        toast('successfull')
        e.target.reset()
    }
    return (
        <div>
            <h2 className='text-5xl mb-5'>Book Service</h2>
            <div className="hero bg-base-200 py-5">
 
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <div className="card-body">
                        <form  onSubmit={handleBook}>

        <fieldset className="fieldset">
          <label className="label">Name</label>
          <input type="text" name='name' className="input" placeholder="Enter Your Name" />
          <label className="label">Email</label>
          <input type="email" name='email' className="input" placeholder="Enter Your Email" />
         
          <button type='submit' className="btn btn-neutral mt-4">Book Now</button>
        </fieldset>
                        </form>
      </div>
    </div>
 </div>
 </div>
    );
};

export default BookServiceForm;