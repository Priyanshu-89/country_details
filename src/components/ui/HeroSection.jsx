import { FaLongArrowAltRight } from "react-icons/fa";

const HeroSection = () => {
  return (
     <main className='hero-section main'>
      <div className="container grid grid-two-cols">
        <div className="hero-content"> 
          <h1 className="heading-xl">
            Explore the World, One Country at a Time.
          </h1>
          <p className="paragraph">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Corrupti itaque provident ipsum quasi laboriosam veniam repellendus odit cum!
          </p>
          <button className='btn btn-darken btn-inline bg-white-box'>
            Start Exploring <FaLongArrowAltRight />
          </button>
        </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1650526087824-163941841b52?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Loading..."  className="banner-image"/>
             </div>
      </div>
    </main>
    
  )
}

export default HeroSection
