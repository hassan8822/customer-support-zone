import React from 'react';
import CustomerCard from './Customer/CustomerCard';
import Taskbar from './Taskbar';


const Card = ({tickets, handleAdd}) => {


    return (
        <section className='grid grid-cols-1 gap-10 mt-10 '>
            <div >
                <h2 className='text-2xl font-bold text-gray-800 mb-6'>Customer Tickets</h2>

        
        
    
           
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-50'>
                
                    {
                        tickets.map(ticket =>(
                            <CustomerCard key={ticket.id} ticket={ticket} handleAdd ={handleAdd}></CustomerCard>

                           
                    ))}

            

            </div>
           
        
            
    
        </div>
        </section>
    );
};

export default Card;