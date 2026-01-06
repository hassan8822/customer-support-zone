
const Navbar = () => {
  return (
    <div className=" flex flex-col lg:flex-row justify-center
    lg:justify-between items-center shadow-2xl  gap-5">

            <h1 className="font-bold">CS — Ticket System</h1>


      
      <nav>
        <ul className="flex gap-16  ">
          <li className="hover:font-bold">
           
            Home
          </li>

          <li className="hover:font-bold">
          
              FAQ
        
          </li>
          <li className="hover:font-bold">
            
              Changelog
          </li>

          <li className="hover:font-bold">
           
              Blog
          </li>

          <li className="hover:font-bold">
            Download
          </li>

          <li className="hover:font-bold">
            Contact
          </li>
           <button className="bg-[#422AD5] text-white px-4 py-2"><span>+ </span>  New Ticket</button>

        </ul>
       
      </nav>
    </div>
  );
};

export default Navbar;