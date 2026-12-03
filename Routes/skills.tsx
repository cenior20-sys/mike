import './routes.css'
const Skills = ()=>{
    return(
        <div>
          <section className="skills">
           <h2>My Skills</h2>
           <p className='skills-sub'>vital skills i use to work.</p>

           <div className='skills-wrap'>
            <div className='skill-box'>
                <h3>HTML</h3>
                <p>i use this to structure websites</p>
                <span>90%</span>
            </div>
            <div className='skill-box'>
                <h3>CSS</h3>
                <p>i use this design the structured websites</p>
                <span>80%</span>
            </div>
            <div className='skill-box'>
                <h3>REACT</h3>
                <p>i use this to build fast and modern websites</p>
                <span>70%</span>
            </div>
            <div className='skill-box'>
                <h3>Content & Design</h3>
                <p>i can arrange products for online sales</p>
                <span>90%</span>
            </div>

           </div>


          </section>
            
        </div>
    )
}
export default Skills;