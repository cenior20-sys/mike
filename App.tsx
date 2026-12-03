

import Pages from "./component/nav";
import { Routes,Route } from "react-router";
import Home from "./Routes/home";
import About from "./Routes/about";
import Contact from "./Routes/contact";
import Skills from "./Routes/skills";

// import Country from "./component/all countries";









function chat(){
 

  
 return(

      <div>

         
         <Pages />
         <Routes>
            <Route path ="/"  element={<Home />} />
            <Route path ="/About" element={<About />} />
            <Route path ="/Contact" element={<Contact />} />
            <Route path ="/Skills" element={<Skills/>} />

         </Routes>
           
           

             {/* <Country/> */}



      </div>
     
            

         
    

        

         
           
       

       
        
    




 )


}
export default chat;




