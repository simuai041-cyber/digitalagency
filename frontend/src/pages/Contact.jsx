import { useState } from "react"

export default function Contact()
{
    const [formdata, setFormdata]=useState({
        name:"",
        email:"",
        subject:"",
        message:""
    })

    const handleChange=(e)=>{
        setFormdata({
            ...formdata,
            [e.target.name]:e.target.value
        })
    }

    const handleSubmit=async(e)=>{
        e.preventDefault()
        console.log(formdata)
        try {
            const response=await fetch("https://digitalagency-backend.onrender.com/api/insertcontact",{
                headers:{'content-type':'application/json'},
                method:"POST",
                body:JSON.stringify(formdata)
            })
            const data=await response.json()
            if(response.ok){
                alert(data.message)
                setFormdata({
                    name:"",
                    email:"",
                    subject:"",
                    message:""
                })

            }
            else{
                alert(data.error)
            }
        }
        catch(err){
            console.log(err)
            alert("error")
        }
    }

    return(
        <>
      <div className='row'>
  <div className='col-lg-12 text-center mt-5'>
    <span className='contact '>Contact</span>
    <div>
    <span className='necessary'>Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit</span>
  </div>
  </div>
</div>

{/*Form Start*/}
<div className='row p-5'>
    <div className='col-lg-5 px-4'>
      <div className='border border-5 rounded-5 mt-5 p-4 text-white '>
        <div className="text-center ">
        <h2><i class="bi bi-chat-dots-fill bg-primary rounded-3  p-2 me-3"></i></h2></div>
      <h2 className="mt-4">Let's Start a Conversation</h2>
      <p>Let's connect and create something amazing together! Get in touch with us for any questions, inquiries, or support.Fill out the contact form below, and we’ll get back to you as soon as possible.</p>
      <form onSubmit={handleSubmit} >
        <div className='row' id='messageform'>
          <div className='col-lg-6'>
      <input type='text ' className='form-control' placeholder='Your Name' name="name" value={formdata.name} onChange={handleChange}></input>
      </div>
      <div className='col-lg-6'>
      <input type='text' className='form-control'placeholder='Email Address' name="email" value={formdata.email } onChange={handleChange}></input>
      </div>
      <div className='col-lg-12'>
      <input type='text' className='form-control'placeholder='Whats this about' name="subject" value={formdata.subject} onChange={handleChange}></input>
      </div>
      <div className='col-lg-12'>
      <textarea className='form-control' rows="7" name="message" value={formdata.message} Placeholder='Tell us more about your project' onChange={handleChange}></textarea>
      </div>
      <div className='col-lg-12 d-grid'>
      <button className=' btn  formbtn' >Send Message<i className='bi bi-send p-2 '></i></button>
      </div>  
      </div>
      </form>
      </div>
      </div>
      <div className='col-lg-7 px-5'>
        <div className='ready '>Ready to Transform Your Ideas?</div>
        <div className='sed mt-2 mb-3'>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium totam rem aperiam eaque ipsa quae ab illo inventore.

</div>
      <div class="email-card">
    <div class="email-icon">
        <i class="bi bi-envelope-at"></i>
    </div>
    <div>
        <h5>Email Us</h5>
        <p>hello@productdemo.com</p>
        <span>Response in 2-4 hours</span>
    </div>
</div>
  <div class="email-card mt-4">
    <div class="email-icon">
       <i class="bi bi-telephone-fill"></i>
    </div>

    <div>
        <h5>Call Us</h5>
        <p>+1 (555) 987-6543</p>
        <span>Available 9AM - 6PM EST</span>
    </div>
</div>
  <div class="email-card mt-4">
    <div class="email-icon">
        <i class="bi bi-geo-alt-fill"></i>
    </div>

    <div>
        <h5>Visit Our Office</h5>
        <p>4821 Broadway Street, New York, NY 10013

</p>
        <span>Open Monday - Friday</span>
    </div>
    </div>
    <div className=" badge d-flex border-none rounded-4 ">

        <div className="hour">
            <h3>24h</h3>
            <p>Average Response</p>
        </div>

    <div className="hour">
    <h3>98%</h3>
        <p>Client Satisfaction</p>
        </div>
        <div className="hour">
            <h3>150+</h3>
        <p>Projects Delivered</p>
        </div>
</div>
<h3 className="connect">Connect With Us</h3>
<div className="contact-icons d-flex">
<div className="connect-icons">
    <i className="bi bi-linkedin"></i>
    </div>
    <div className="connect-icons">
    <i class="bi bi-twitter-x "></i>
    </div>
    <div className="connect-icons">
    <i class="bi bi-github "></i>
    </div>
    <div className="connect-icons">
    <i class="bi bi-discord "></i>
</div>
</div>


</div>
</div>  
        
        </>
    )
}