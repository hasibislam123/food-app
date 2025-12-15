import React from 'react';

const Authlayout = ({ children }) => {
   return (
      <div className='flex min-h-screen gap-5'>
         <div className='flex-2'> {children} </div>
         <div className='flex-1'>
            <h1 className='text-5xl font-bold'>
               welcome for Authentication
            </h1>
         </div>

      </div>
   );
};

export default Authlayout;