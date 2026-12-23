import { Outlet, Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css"; // Import AOS styles
import { useEffect } from "react";

export default function Layout()
{
  useEffect(() => {
    AOS.init({
      duration: 1000, // Animation duration in milliseconds
      // once: true,     // Whether animation should happen only once while scrolling down
    });
  }, []);

    return(
        <>
        <div className='container-fluid background  '>
  <div className='row'>
    <div className='col-lg-10 mx-auto mt-4 mb-5 '>
<nav class="nav navbar-dark  navbar navbar-expand-lg  rounded-4 ">
  
    <a class="navbar-brand ms-5 m-1" href="#">Clarity</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse justify-content-between" id="navbarNavDropdown">
      <ul class="navbar-nav">
        <li class="nav-item">
          <Link class="nav-link active ms-3" aria-current="page" to="/">Home</Link>
        </li>
        <li class="nav-item">
          <Link class="nav-link ms-4" to="/About">About</Link>
        </li>
        <li class="nav-item">
          <Link class="nav-link ms-4" to="/services">Services</Link>
        </li>
           <li class="nav-item">
          <Link class="nav-link ms-4" to="/portfolio">Portfolio</Link>
        </li>
           <li class="nav-item">
          <Link class="nav-link ms-4" to="/team">Team</Link>
        </li>
        <li class="nav-item">
          <Link class="nav-link ms-4" to="/Blog">Blogs</Link>
        </li>

        {/* <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle ms-4" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Dropdown link
          </a>
          <ul class="dropdown-menu">
            <li><a class="dropdown-item" href="#">DropDown1</a></li>
            <li><a class="dropdown-item" href="#">DropDown2</a></li>
            <li><a class="dropdown-item" href="#">DropDown3</a></li>
          </ul>
        </li> */}
     
          <li class="nav-item">
          <Link class="nav-link ms-4" to="/contact">Contact</Link>
        </li>
        </ul>
        <Link to="/SignUp">
        <button className='getstarted  rounded-4 p-2 me-2 '>Get Started</button>
        </Link>
      </div>
      </nav>
    </div>
  </div>




<Outlet/>




  

{/*footer start*/}
<div className=' footer container-fluid '>
<hr></hr>
<div className=' footer row p-3 '>
  <div className='col-lg-4 ps-5'>
    <h3>Clarity</h3>
    <p>A108 Adam Street New York, NY 535022</p>
    <p>Phone: +1 5589 55488 55</p>
    <p>Email: info@example.com</p>
  </div>
  <div className='col-lg-2'>
    <h5>Useful Links</h5>
    <p href="#" >Home</p>
    <p href="#" >About Us</p>
    <p href="#" >Services</p>
    <p href="#" >Term of Service</p>
    <p href="#" >Privacy Policy</p>
  </div>
  <div className='col-lg-2'>
    <h5>Our Services</h5>
    <p>Web Design</p>
     <p>Web Development</p>
      <p>Product Management</p>
       <p>Marketing</p>
        <p>Graphic Design</p>
  </div>
  <div className='col-lg-2'>
    <h5>Why Choose Us</h5>
    <p>Creative Approach</p>
     <p>Quality Solutions</p>
      <p>Expert Team</p>
       <p>Client Satisfaction</p>
        <p>Proven Results</p>
  </div>
  <div className=' col-lg-2 '>
    <h5>Quick Support</h5>
    <p>24/7 Assistance</p>
     <p>Contact Us</p>
      <p>Customer Support</p>
       <p>Help Center</p>
        <p>FAQs</p>
  </div>
  <hr></hr>
  

</div>

<div className='row'>
  <div className='col-lg-12 '>
    <p className='text-white text-center '>© Copyright<span className='fw-bold'> Clarity</span> All Rights Reserved</p>
    <p className='text-white text-center'>Designed by <span className='madebootstrap'>BootstrapMade</span></p>
  </div>
</div>
</div>

</div>

        </>
    )
}
{/*simuai041_db_user   fB5RYQTEe9hazeUK   */} 