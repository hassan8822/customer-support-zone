
import { useEffect,useState } from 'react';
import './App.css'
import Banner from './components/Banner'

import Navbar from './components/Navbar'
import Card from './components/Card';
import { toast } from 'react-toastify';
import Taskbar from './components/Taskbar';
import Footer from './components/Footer/Footer';



const customerTickets =() => fetch("./tickets.json").then((res) => res.json());

function App() {
  const [tickets, setTickets] = useState([]);
  const [inProgress, setInProgress] =useState([]);
  const [resolved, setResolved] =useState([]);
  
useEffect(() => {
    customerTickets().then(data => setTickets(data));
  }, []);



   

  const handleAdd = (ticket) => {
    setTickets(tickets.filter(t => t.id !== ticket.id));
    setInProgress([...inProgress, ticket]);
    toast.success("Ticket added to Task Status");
  };

  const handleComplete = (ticket) => {
    setInProgress(inProgress.filter(t => t.id !== ticket.id));
    setResolved([...resolved, ticket]);
    toast.success("Ticket resolved successfully");
  };
  const handleRemove = (task) => {
  setResolved(prev => prev.filter(t => t.id !== task.id));
};



 

  return (
    <>
     <header className='w-11/12 mx-auto py-3'>
        <Navbar></Navbar>
        
     </header>

     <section className='w-11/12  mx-auto py-5'>
      <Banner  inProgressCount={inProgress.length}
       resolvedCount ={resolved.length}></Banner>

     </section>

     <section className='w-11/12 mx-auto py-5 grid grid-cols-1 lg:grid-cols-4 gap-8' >
      
      <div className='lg:col-span-3'>
         <Card tickets={tickets} handleAdd={handleAdd}> </Card>

      </div>
      <div className='lg:col-span-1'>
        
      <Taskbar
           inProgress={inProgress} resolved={resolved} handleComplete={handleComplete}
            handleRemove={handleRemove}>
           

      </Taskbar>

      </div>
       
      
     </section>
    <Footer></Footer>
     

    
    
    </>
  )
}

export default App
