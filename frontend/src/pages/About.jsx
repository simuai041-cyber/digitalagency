import "./About.css";
import React from "react";

export default function About()
{
return(
<>
{/*ABOUT US*/}
<div className="container-fluid ms-2 mt-5 mb-5"
 >
    
<div className='row'>
  <div className='col-lg-6 text-white '>

<div className=" aboutdigital col-lg-4 mb-3 text-center ms-5   rounded-5" >
  <h5 className="aboutdigital mt-1 ">About Us<i class="bi bi-arrow-right-square-fill ms-1"></i></h5>
</div>
<h2 className="ms-5 display-4 digitalsuccess">We Turn Ideas Into <span className="success">Digital Success</span></h2>
<p className="ms-5">We are creative digital agency focused on helping businesses grow through innovative technology, modern design, and effective digital marketing strategies.</p>

  </div>

<div className=" images col-lg-6 ">
   <img className=" height=400px" width="100%"src='/images/aboutlaptop.png'/>
</div>

</div>

<div className="row gap-3 ">
  <div className="col-lg-2 border rounded-4 ms-5 sucessbg ">
    <h3 className="mt-3 fw-bold"><i className=" trophy bi bi-trophy-fill me-3 rounded-2"></i>5+</h3>
    <h6 className="ms-5 fw-bold ">Years Experience</h6>
  </div>


   <div className="col-lg-2 border rounded-4  sucessbg   ">
    <h3 className="  mt-3 fw-bold"><i className=" trophy bi bi-bag-check-fill   me-3  rounded-2"></i>25+</h3>
    <h6 className="ms-5 fw-bold">Projects</h6>
  </div>

   <div className="col-lg-2 border rounded-4  sucessbg">
    <h3 className="mt-3 fw-bold"><i className=" trophy bi bi-person-fill-check  me-3  rounded-2"></i>30+</h3>
    <h6 className="ms-5 fw-bold ">Happy Clients</h6>
  </div>

</div>
<br></br>


 <div className="row">
  <div className="col-lg-5 ">
     <img className= "happymeeting" src='/images/meets.jpg'/>
    
  </div>

<div className="col-lg-6 our-story">
  <div className="col-lg-3 p-2 text-center"><h5 className="story ">Our Story</h5></div>
  <h1 className="display-3 ms-4">Building a Better Digital Future <span className="together">Together</span></h1>
  <p >
At Clarity, we are a creative digital agency passionate about turning innovative ideas into meaningful digital experiences. Our team of talented developers, designers, and digital strategists works collaboratively to understand your goals and deliver modern, user-friendly, and effective digital solutions. From web development and UI/UX design to digital marketing, we combine creativity with technology to help businesses build a strong online presence, achieve growth, and bring their vision to life. We believe every project is an opportunity to innovate, create value, and build lasting relationships with our clients.</p>
</div>

</div> 
<div className="page-ending-line"></div>



</div>






</>




)



}