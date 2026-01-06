

import React from "react";

const CustomerCard = ({ticket, handleAdd}) => {
  const priority = ticket.priority.toLowerCase();
  const priorityColor =  priority.includes('high') ? 'text-red-500 font-bold' :
    priority.includes('medium') ? 'text-amber-500 font-bold' : 
    'text-green-500 font-bold';
  return (
    <div className="p-5 rounded-xl shadow relative space-y-3  ">
        <div className="flex justify-between">
             <h2 className="text-xl gap-8">
    
         {ticket.title}
      </h2>
      <button
          onClick={() => handleAdd(ticket)}
          className="bg-green-300 text-green px-3 py-1 rounded-xl text-xs"
        >
          {ticket.status}
          
        </button>
  
            
        </div>
        <div>
            <p>{ticket.description}</p>
        </div>

        <div className="flex justify-between">
           #{ticket.id}
            <span className={priorityColor}>
          {ticket.priority}
        </span>
            
            <div className="flex gap-5">
                <p>{ticket.customer}</p>
            <p>{ticket.createdAt}</p>

            </div>
           
            
        </div>
       


     
    </div>
  );
};

export default CustomerCard;