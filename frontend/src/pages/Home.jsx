
import ServiceDiv from '../components/ServiceDiv'
import CardsDiv from '../components/CardsDiv'
import PortfolioDiv from '../components/PortfolioDiv'
import { Pagination, A11y, Autoplay } from 'swiper/modules';
import Leadership from '../components/leadership';

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
function Home() {


  return (
    <>
  
  <div className='row p-5'>
    <div className='col-lg-6 'data-aos="fade-right">
      
      <div className=' TRANSFORM text-white display-4 mt-5 me-5 ms-5'>Transform Your Digital Presence</div>
      <div className=' innovation mb-4 me-5 ms-5 mt-4'>We create innovative digital solutions that drive growth<br></br> and elevate your brand. From web development to digital marketing, we're your partners in digital transformation.</div>
      
      <button className='btn2 p-3 ms-5 rounded-5 '>Get Started</button>
    <button className='btn0 p-3 border-2   m-3 rounded-5 '>Our Work</button>
    

      <div class="container text-center" >
  <div class="row align-items-center text-white">
    <div class="col">
     <div className='header' data-target="150">150</div>
     <div className='projects'>Projects Completed</div>
      </div>
    
    
    <div class="col" >
      <div className='header' data-target="95">95</div>
      <div className='projects'>Client Satisfaction</div>
      </div>
      <div class="col">
      <div className='header' data-target="24">24</div>
      <div className='projects'>Team Members</div>
      </div>
  </div>
</div>      
 </div>
       <div className='col-lg-6' data-aos="fade-left">
         
        <img className='image7 ' src='/images/brain.png
        '/>
      </div>
  </div>

{/*row 1 done*/}
<div className='row text-white m-5'>
  <div className=' col-lg-6'>
    <div className='discover fw-bold   '><p>Discover Our Story</p></div>
    <h1 className='innovation-solutions' data-aos="zoom-out-up">Innovative Solutions for a Digital-First World</h1><br></br>
    <p className='innovative-para'>Digital Clarity delivers innovative and creative digital solutions for the modern world. We combine technology, creativity, and smart strategies to help businesses grow and build a strong online presence.</p><br></br>
    <div className='text-design'>
    <div className='mb-4   '><i class="  bi-patch-check "><span className='ms-2'>Delivering smart digital solutions that simplify business growth.</span></i></div>
    <div className='mb-4'><i class=" bi-patch-check"><span className='ms-2'>Creating innovative designs with modern technology and creativity..</span></i></div>
    <div className=''><i class=" bi-patch-check"><span className='ms-2'>Transforming ideas into powerful digital experiences.</span></i></div>
    </div>
    <button className='discoverbtn  btn-primary m-5 rounded-5 p-2 pe-3 ps-3 '>Discover More</button>
  </div>
  <div className='col-lg-6'>
    

  <div className='overlaydiv'>
<img className='meeting rounded-4 border border-2' src='/images/meeting.jpg' data-aos="flip-up"/>
<div className=''>
<img className='successful-meeting 'src='/images/successful meeting.jpg'/>
</div>
</div>

</div>

</div>


{/*ROW 2 DONE*/}
<div className='row' data-aos="fade-down"
     data-aos-easing="linear"
     data-aos-duration="1500">
  <div className='col-lg-12'>
    <div className=' heading text-white text-center display-6 fw-bold pt-5'>Services</div><br></br>
    <div className='service text-center'>We provide innovative digital services and smart solutions to help businesses grow and succeed in the online world.</div>
  </div>
</div> 

<div className='  row row-cols-3 m-5  '>
  
<ServiceDiv 
image="/images/aboutUs.jpg"
popular="MOST POPULAR"
icon="bi bi-palette-fill"
 title="Brand Indentity Design"
 para="Brand identity design creates a unique visual style that makes your business recognizable and memorable." />

<ServiceDiv title="UI/UX Design"
image="/images/madam.jpg"
icon="bi bi-journal-text"
para="Creates user-friendly and visually appealing digital experiences that improve usability and customer satisfaction."/>

<ServiceDiv title="Web Development"
icon ="bi bi-code-slash"
 para="Builds responsive, high-performance websites that deliver seamless functionality and engaging user experiences."/>


</div>
<div className='row justify-content-center  p-3'>
  <div className='col-lg-10   '>
    <div className='para border   text-center rounded-5 '>
    <h2 className='para1 mt-3 p-3'>Ready to Transform Your Digital Presence?</h2>
  <p className='para2 mt-3 '>Let's discuss your project and create something amazing together</p>
    <button className='btn btn-primary m-3 rounded-4 p-2 mb-5'>Get Started Today</button>
    </div>
    </div>
    </div>  
    
      <div className='container-fluid'>
        <div className='row'>
      <div className='col-lg-12'>
        <div className=' portfolio display-6 text-center  '>Portfolio</div>
        <p className='m-2 mb-4 para3 text-center  '>Showcases completed projects and creative work to highlight skills, experience, and achievements.</p><br></br>
        <div className='row'>
          <div className='col-lg-10 text-center ms-5'>
          <button className='btn btn-primary m-2 rounded-4 mt-2 ms-5  '>All Projects</button>
        <button className='btn btn-primary m-2 rounded-4 '>Web Design</button>
        <button className='btn btn-primary m-2 rounded-4'>Mobile Apps</button>
        <button className='btn btn-primary m-2 rounded-4'>Branding</button>
        <button className='btn btn-primary m-2 rounded-4 '>UI/UX</button>
      
    </div>
    </div>
    </div>
    </div>
    </div>

<div className='row mt-5 ms-4 me-4'>
<PortfolioDiv
    image="/images/book.jpg"
    designing="WEB DESIGN"
    rating="4.8"
    title="Digital Innovation Platform"
    para="A modern digital platform designed to simplify workflows, enhance productivity, and deliver seamless digital experiences through innovative technology."
    technologies={["React", "Node.js", "AWS"]}
/>
<PortfolioDiv
    image="/images/flower.jpg"
    designing="MOBILE APP"
    rating="4.9"
    title="Smart Productivity App"
    para="A smart productivity application designed to manage daily tasks, organize schedules, and improve efficiency with a simple and user-friendly experience."
    technologies={["Flutter", "Firebase", "AI"]}
/>
<PortfolioDiv
    image="/images/stationary.jpg"
    designing="BRANDING"
    rating="5.0"
    title="Modern Brand Identity"
    para="A creative brand identity crafted to build a strong visual presence through unique logos, elegant typography, and consistent design elements."
    technologies={["Illustrator", "Figma", "Brand"]}
/>
</div>
 


<div className='row justify-content-center  p-3'>
  <div className='col-lg-9   '>
    <div className='para border border-4 text-center rounded-4 mt-5 mb-5'>
    <h4 className='para1 mt-4 p-3'>Ready to start your next project??</h4>
  <p className='para2 mt-3 '>Let's work together to bring your digital vision to life</p>
    <button className='btn btn-primary m-3 rounded-4 p-2'>Start a Project</button>
    <button className='btn1 border-2  m-3 rounded-4 p-2 mb-4'>View All Work</button>
    </div>
    </div>
    </div>
    <div className='row'>
      <div className='container-fluid'>
      <div className='col-lg-12'>
        <div className=' whyy  display-5 text-center mt-5 '>Why Us?</div>
        <p className=' para3 text-center m-4 '>We deliver innovative solutions, reliable support, and quality services to help your business grow.</p><br></br>
     </div>


  </div>
  </div>










  <div className='  row justify-content-center m-5 '>
  <div className='col-lg-3 me-5 border border-2 rounded-5 '>
    <div className=' text-center mt-4'>
      <i className=" paint-icon bi bi-palette"></i>
      </div>
      <div className='text-center textcolor pt-4'><h3>Creative Excellence</h3>
      <p className='p-3 mb-3'>We believe in turning creative ideas into meaningful digital experiences. Our team combines innovation, design, and technology to deliver unique solutions that make your brand stand out.</p>
      <hr className=' ms-4 me-4 p-1'></hr>
      <div className='text-center'>
      <h2>95</h2>
      <p className='pb-4'>% Client Satisfaction</p>
      </div>  
     </div>
  </div>
 <div className='col-lg-3 me-5 border border-2 rounded-5 '>
    <div className=' text-center mt-4'>
      <i className=" paint-icon bi bi-graph-up-arrow"></i>
      </div>
      <div className='text-center textcolor pt-3'><h2>Proven Results</h2>
      <p className='p-1 pt-3 mt-3 mb-5 '>We focus on delivering measurable outcomes that drive business growth. Our effective strategies and innovative solutions help turn goals into real achievements.</p>
      <hr className=' ms-4 me-4 p-1'></hr>
      <div className='text-center'>
      <h2>200</h2>
      <p className='pb-4'>% ROI Increase</p>
      </div>  
     </div>
  </div>


 <div className='col-lg-3  border border-2 rounded-5 '>
    <div className=' text-center mt-4'>
      <i className=" paint-icon bi bi-award"></i>
      </div>
      <div className='text-center textcolor pt-3 '><h2>Expert Team</h2>
      <p className='p-3 mt-3 mb-4'>Turning creative ideas into unique digital experiences through innovative thinking, modern design, and technology that makes every brand stand out.</p>
      <hr className=' ms-5 me-4 p-1'></hr>
      <div className='text-center mt-4'>
      <h2>50</h2>
      <p className='pb-4'>+ Awards Won</p>
      </div>  
     </div>
  </div>
</div>
<div className='row'>
    <div className='col-lg-6 mt-5  '>
      <img className='img6 img-fluid ' src=' /images/brandchoices.png'></img>
      </div>
      <div className='col-lg-6 p-4 mt-5'>
      <div className='text-white display-5 m-5 mt-5'>Why Leading Brands Choose Us</div>
      <p className=' ms-5 paragraph text-white'>We deliver creative digital solutions that help businesses build a strong identity, connect with customers, and achieve lasting growth.</p>
      
      <div className='text-white m-5'><h5>Strategic Thinking</h5>We create smart strategies that align with your business goals and turn creative ideas into meaningful results.</div>
     <div className='text-white m-5'><h5>Data-Driven Approach</h5>We use research and insights to make better decisions, improve performance, and deliver effective digital solutions.</div>
  <div className='text-white m-5'><h5>24/7 Support</h5>We provide reliable assistance, quick responses, and continuous support to ensure a smooth customer experience.</div>
  
      <button className='  btn btn-primary m-4 '>Start Your Project</button>
      <button className='  buttonportfolio rounded-2  p-1 '>View Portfolio</button>
  
  </div>
  </div>


<div className='row p-5 mb-5'>
    <div className='col-lg-6 '>
      
      <div className='  text-white  mt-5 ms-5 mb-4 '><h2 className='fw-bold'>Meet Our Exceptional Team</h2></div>
      <div className='team  ms-5 mb-5 me-5 '>Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae.</div>
      
      
      <div class="container text-center  ">
  <div class="row align-items-center text-white ">
    <div class="col ">
     <div className='header'>50+</div>
     <div>Team Members</div>
      </div>
    
    
    <div class="col ">
      <div className='header'>8</div>
      <div>Departments</div>
      </div>
      <div class="col">
      <div className='header'>15+</div>
      <div>Countries</div>
      </div>
  </div>
</div>      
 </div>
       <div className='col-lg-6'>
         
        <img className='imgmadam p-2 me-5 ms-5' src='/images/madam.jpg'/>
        <img className='mr p-2 me-5 mt-5 ms-2' src='/images/mr.jpg'/>
      </div>
  
</div>

<div className='row '>
    
<Swiper
      // install Swiper modules
      modules={[ Pagination,  A11y, Autoplay]}
      spaceBetween={50}
      slidesPerView={1}
      autoplay
      loop
      pagination={{ clickable: true }}
      breakpoints={{
        // when window width is >= 640px (Tablets)
        640: {
          slidesPerView: 2,
          spaceBetween: 20, 
        },
        // when window width is >= 1024px (Desktops)
        1024: {
          slidesPerView: 3,
          spaceBetween: 30,
        },
      }}

      onSwiper={(swiper) => console.log(swiper)}
      onSlideChange={() => console.log('slide change')}
    >

<SwiperSlide>


  
<Leadership
 image="/images/madam.jpg"
           name="Lisa Thompson"
          designation=" Head of Operations"
          para="Manages daily business operations, coordinates team activities, and ensures smooth workflow across departments. Focuses on improving efficiency, maintaining quality standards, and achieving organizational goals."
      icon="bi bi-envelope-at-fill "
            icon2="bi bi-linkedin"
/>
</SwiperSlide>

<SwiperSlide className='Vp-marketing'>
<Leadership image="/images/VPmarketing.jpg"
           name="Alex Garcia"
          designation="VP of Markeitng"
          para="VP of Marketing Develops innovative marketing strategies to build strong brand awareness, engage target audiences, and drive sustainable business growth through creative campaigns and data-driven decisions."
      icon="bi bi-envelope-at-fill"
      icon2="bi bi-linkedin"/>
      </SwiperSlide>

<SwiperSlide>
<Leadership image="/images/madam.jpg"
           name="Jennifer Walsh"
          designation=" Chief Executiver Officer"
          para="Drives business vision, leads strategic decisions, and manages overall company growth. Focuses on building strong partnerships, improving business performance, and achieving long-term success."
      icon="bi bi-envelope-at-fill"
/>
</SwiperSlide>

<SwiperSlide>
<Leadership image="/images/madam.jpg"
           name="Robert Martinez"
          designation=" Chief Technology Officer"
          para="Chief Technology Officer

Oversees technology innovation to develop smart digital solutions, improve business performance, and drive growth through advanced technology and strategic planning."
      icon="bi bi-envelope-at-fill"
/>
</SwiperSlide>
</Swiper>

</div>




<div className='row justify-content-center  p-3'>
  <div className='col-lg-7 mt-5  '>
    <div className='para border border-4 text-center rounded-4 '>
      <div className='mt-4'>
      <i className=" rocket-icon  bi bi-rocket-takeoff"></i>
      </div>
    <h4 className='para1 mt-3 p-3'>Ready to Join Our Mission?</h4>
  <p className='para2 mt-3 '> At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores.</p>
    <button className='btn btn-primary m-3 rounded-4 p-2'>View Open Roles</button>
    <button className='btn1 border-2  m-3 rounded-4 p-2'>Learn Our Culture</button>
    </div>
    </div>
    </div>


      
    




<div className='row p-5' id='testimonials'>
<Swiper
      // install Swiper modules
      modules={[ Pagination,  A11y, Autoplay]}
      spaceBetween={50}
      slidesPerView={1}
      autoplay
      loop
      pagination={{ clickable: true }}
      breakpoints={{
        // when window width is >= 640px (Tablets)
        640: {
          slidesPerView: 2,
          spaceBetween: 20, 
        },
        // when window width is >= 1024px (Desktops)
        1024: {
          slidesPerView: 3,
          spaceBetween: 30,
        },
      }}

      onSwiper={(swiper) => console.log(swiper)}
      onSlideChange={() => console.log('slide change')}
    >

<SwiperSlide>
<CardsDiv name="Jennifer Martinez"
 designation="Product Designer"
  heading="TechCorp"
   image="/images/madam.jpg" 
   para="Creates user-friendly product designs with a perfect balance of creativity and functionality. Focuses on developing innovative concepts, improving user experiences, and delivering visually appealing solutions.">
</CardsDiv>
</SwiperSlide>

<SwiperSlide>
<CardsDiv name="Alexander Chen"
 heading="InnovatLab" designation="Frontend Engineer"
  para="Develops responsive and interactive web interfaces using modern technologies. Focuses on writing clean code, improving website performance, and creating seamless user experiences across all devices."  
  image="/images/boss.jpg">
 </CardsDiv>
 </SwiperSlide>

 <SwiperSlide>

<CardsDiv name="Rachel Taylor"
 heading="GrowthCo" 
 designation="Marketing Lead" 
 para="Leads marketing strategies, manages promotional campaigns, and builds strong customer relationships. Focuses on increasing brand awareness, generating quality leads, and driving business growth."
 image="/images/miss.jpg">
</CardsDiv>
</SwiperSlide>

<SwiperSlide>

<CardsDiv name="Christopher Lee"
 heading="DevStream" 
 designation="VP Engineering"
para="Oversees the engineering team, manages technical projects, and ensures smooth development processes. Drives innovation, improves system performance, and delivers reliable technology solutions."
  image="/images/mr.jpg">
</CardsDiv>
</SwiperSlide>
<SwiperSlide>

<CardsDiv name="Amanda Rodriguez"
 heading="UserFirst"
  designation="UX Researcher"
  para="Conducts user research, analyzes customer behavior, and gathers insights to improve digital experiences. Focuses on understanding user needs, enhancing usability, and creating intuitive designs."
   image="/images/star.jpg">
</CardsDiv>
</SwiperSlide>

</Swiper>


<div className='row'>
  <div className='col-lg-6'>
<h5>Contact Info</h5>





  </div>






</div>
</div>

   

  








    </>
  )
}
export default Home
