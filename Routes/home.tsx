

const Home = ()=>{
    






    return(
        <div>
            <section className="home">
                <div className='motherdiv'>
                    <div className="div1">
                        <h1 className='font1'>Hi! i'm Mike</h1> <br />
                        <p><h2 className='font1'>Front-end Developer</h2></p><br />
                        <p>
                        <h4 className='font'>
                            I build exceptional digital experiences that are fast,<br />
                            accessible, and visually appealing. Let's create something amazing together <br />
                        fundamentally building something unique, focusing on curating digital masterpieces for you.
                        </h4>
                        </p> <br />
                        <p>  
                        <h4 className='font'>
                            I am a front-end developer based in Port-Harcourt. <br />
                            I build simple, fast and responsive Websites with HTML,CSS & JavaScript. <br />
                            I love clean designs and make things work on mobile, ensuring that clients <br />
                            always stay satisfied.
                        </h4>
                        </p>         
                        
                        <button className="divbutton"><a href="src\connectors\works.html" className="info">View Work</a></button>
                
                    </div>


                    <div className='div2'>
                        <img src="src\component\images tech10.png" alt="" />

                    </div> 

                </div>
                    
                       
            </section>


            <section className="works">
                <h2>Services i provide</h2>
                <div className="work-box">
                <div className="project" >
                    <b>Safety Boot Store</b>
                    <p>Business websites</p>
                <div id="p1" className="pop">A simple e-commerce page for safety boots with WhatsApp order button. Built with  HTML & CSS responsive layout.</div>
                </div>

                <div className="project" >
                    <b>Personal Portfolio</b>
                    <p>Portfolio site</p>
                    <div id="p2" className="pop">My first Portfolio with 2 sections, smooth scroll and pop-up boxes. Shows my skills and contact form.</div>
                    
                </div>
                
                <div className="project" >
                    <b>Quick Bites</b>
                    <p>Food order UI</p>
                    <div id="p3" className="pop">A food order landing page with product cards, buy now buttons and cart icon in header.</div>
                    
                </div>

                <div className="project" >
                    <b>Business Landing Page</b>
                    <p>Business website</p>
                    <div id="p3" className="pop">A business landing page showcasing services with hire me button. Also built with HTML and CSS responsive layout</div>
                    
                </div>

                </div>
            </section>

            <section className="section3">
                <h1 className="works1">My Works</h1>
                <p className="subtitle">Here are some projects i've built</p>
                <div className="works-container">
                    <div className="work-card">
                        <img src="src\component\image ship.png" alt="" />
                        <h3>Food Store E-commerce</h3>
                        <p>Full e-commerce website with cart functionality built with HTML,CSS and JavaScript.</p>
                        <a href="">View Project</a>
                    </div>

                    <div className="work-card">
                        <img src="src\component\imageBoot.png" alt="" />
                        <h3>Boot Store E-commerce</h3>
                        <p>Responsive landing page for a boot store, shoes and other footwear built with modern U.I. </p>
                        <a href="">View Project</a>
                    </div>

                    <div className="work-card">
                        <img src="src\component\images port.png" alt="" />
                        <h3>Portfolio Website</h3>
                        <p>Personal portfolio website like this showcase skill, talent and every service you offer to your clients</p> <br />
                        <a href="src\connectors\homepage.html">View Project</a>
                    </div>
                </div>

            
            </section>


            <section className="Hire">
                <div className="card">
                <h2 className='lets'>Let's Work Together</h2>
                <p className='lets'>i'm available for front end projects.</p>

                <a href="tel: +2348079439773">+234 807 943 9773</a>
                <a href="mailto: cenior20@gmail.com">cenior20@gmail.com</a>
                <a href="https://wa.me/2348079439773"target ="_blank">Chat on WhatsApp</a>
                
                
                </div>

            </section>

            <footer className="footer">
                
                <p>front-end developer | web learner | Port Harcourt</p>

                <div className="footer-links">
                <a href="#home">Home</a>
                <a href="#second">Works</a>
                <a href="#contact">Contact</a>
                </div>

                <div className="footer-socials">
                <a href="#">WhatsApp</a>
                <a href="#">Instagram</a>
                <a href="#">Email</a>
                </div>
                <p className="copy">copyright 2026 Mike. All rights reserved.</p> 
            </footer>




            
        </div>
    )
}
export default Home;