 import { useState, useEffect } from "react";
import { useParams } from "react-router-dom"; 

export default function BlogDetails(){
    const {blogid}=useParams()
    console.log(blogid)
   

        const [item, setitems] = useState();
        
        
            useEffect(() => {
        
                fetch(`https://digitalagency-backend.onrender.com/api/viewBlogById/${blogid}`)
                    .then(res => res.json())
                    .then(data => setitems(data))
                    .catch(err => console.log(err));
        
            }, [blogid]);
        
if(!item)
{
    return <h1>Loading....</h1>
}
return(

    <>
    <div className="container-fluid mb-5 mt-3">
    <div className="row">
    

        <div className="col-lg-8" key={item._id}>
            <div className="card rounded-5">
                <img src={item.imageurl}
                style={{height:"220px",objectFit:"cover"}}

                
                />
                <div className="card-body">
                    <h4 className="text-white mt-1 mb-3">{item.title}</h4>
                    <div className="text-white " dangerouslySetInnerHTML={{ __html:item.description}}></div>
                    <h4 className=" mt-1 mb-3">{item.category}</h4>
                  
                 </div>
                 </div>
                    


            </div>


   



    </div>




    </div>
    
    
    
    
    </>



)


    
    
}