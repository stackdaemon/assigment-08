import React from 'react';
import error from "../assets/error-404.png"

const Error404 = () => {
     return (
          <div>
               <div className="">
        <div className="text-center mt-20">
          <img className="inline mb-4" src={error} alt="" />
          <h2 className="text-3xl font-bold">OPPS!! APP NOT FOUND</h2>
          <p>
            The App you are requesting is not found on our system. please try
            another apps
          </p>
        </div>
       
      </div>
          </div>
     );
};

export default Error404;