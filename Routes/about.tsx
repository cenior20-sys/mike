import React from "react";
import { Link } from "react-router";

import './routes.css'
const About = ()=>{
    return(
        <div>
            <section className="about">
            <div className="about-wrap">
                <div className="about-img">
                    <p><img src="src\component\images tech10.png" alt="" /></p>
                </div>

               <div className="about-text">
                <h2>About Me</h2><br />
                <h3> Web Developer from Port Harcourt</h3>
                <p>
                  My name is Mike. i currently reside in Port-Harcourt,Rivers State.
                  i started with selling quality boots and from there i developed interest in web development.
        
                </p>
                <p>
                  My goal is simple-to build a good business, grow my skills and to help small businesses to sell online
                  by building simple, clean and fast websites for them.
                </p>
                <div className="about-info">
                    <p><b>Name: </b>Mike</p>
                    <p><b>Location: </b>Port Harcourt, Nigeria</p>
                    <p><b>Work: </b>Safety boot Merchant & Web Developer</p>
                    <p><b>Available: </b>Open for Work</p>
                </div>
               </div>
            </div>
          </section>
            
        </div>
    )
}
export default About;