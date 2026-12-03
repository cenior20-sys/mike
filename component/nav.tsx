
import { useState } from 'react';
import './nav.css'
import { Link } from 'react-router';
import { FaBars,FaTimes } from 'react-icons/fa';

function Pages(){
    const [isOpen, setisOpen] = useState(false);

    // function openLink(){
    //     setisOpen(true);
    // }

    // function closeLink(){
    //     setisOpen(false);
    // }


   

    return(
        <nav>
            <Link className='hnav' to="/">
             <h1>My Portfolio</h1>
            </Link>


               <div className='navbar'>
                  
                    <Link className='link' to="/">
                        Home
                    </Link>
                    <Link className='link' to="/About">
                        About
                    </Link>
                    <Link className='link' to="/Contact">
                        Contact
                    </Link>
                     <Link className='link' to="/Skills">
                        Skills
                    </Link>
                </div>

                <div className='hamburger'>  
                    <button onClick={()=>setisOpen(true)}>
                        <FaBars size={24}/>
                    </button>
                </div>




                {isOpen && <div className='overlay' onClick={()=>setisOpen(false)}/>}
                <div className={isOpen? "sidebar open":"sidebar"}>
                    <div className='sidebar-top'>
                       <h2>Menu</h2>
                       <button onClick={()=> setisOpen(false)}>
                        <FaTimes size={24}/>
                       </button>

                    </div>


                    
                    <Link className='link' to="/" onClick={()=> setisOpen(false)}>
                        Home
                    </Link>
                    <Link className='link' to="/About" onClick={()=> setisOpen(false)}>
                        About
                    </Link>
                    <Link className='link' to="/Contact" onClick={()=> setisOpen(false)}>
                        Contact
                    </Link>
                    <Link className='link' to="/Skills" onClick={()=> setisOpen(false)}>
                        Skills
                    </Link>
                    




                    
           
           
                </div>
            
        </nav>
        
        
    
           
    
           

    )

 
}
export default Pages;