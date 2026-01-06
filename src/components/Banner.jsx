
import React from 'react';


const Banner = ({inProgressCount, resolvedCount}) => {
  

    return (
        <div className=' grid grid-cols-1 lg:grid-cols-2 
          gap-6 mb-10 bg-gray-50 '>
            <div className= "relative overflow-hidden h-64  flex flex-col items-center justify-center text-white bg-[#422AD5] rounded-2xl">
             
                <img src="/vector1.png" alt="" className='absolute left-0 top-0 h-full w-1/3  object-cover opacity-70"' />
                <img src="/vector1.png" alt="" className='absolute right-0 top-0 h-full w-1/3  object-cover pointer-events-none scale-x-[-1] opacity-70' />

                <div className="relative z-10 flex flex-col items-center">
                    <span className="text-2xl lg:text-3xl font-light tracking-wide mb-2">In-Progress</span>
                    <span className="text-7xl lg:text-8xl font-medium">{inProgressCount}</span>
                    </div>
             
                

            </div>
              <div className= "relative overflow-hidden h-64  flex flex-col items-center justify-center text-white bg-linear-to-br from-[#54CF68] to-[#00827A] rounded-2xl">

                <img src="/vector1.png" alt="" className='absolute left-0 top-0 h-full w-1/3  object-cover opacity-60 ' />

                <img src="/vector1.png" alt="" className='absolute right-0 top-0 h-full w-1/3  object-cover pointer-events-none scale-x-[-1] opacity-80' />
                 <div className="relative z-10 flex flex-col items-center">
                    <span className="text-2xl lg:text-3xl font-light tracking-wide mb-2">Resolved</span>
                    <span className="text-7xl lg:text-8xl font-medium">{resolvedCount}</span>
                    </div>
              </div>

    

            
        </div>
    );
};

export default Banner;