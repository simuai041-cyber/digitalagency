 import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./About.css";
 

export default function Blog(){
    
   

        const [items, setitems] = useState([]);
        
        
            useEffect(() => {
        
                fetch("https://digitalagency-backend.onrender.com/api/viewblog")
                    .then(res => res.json())
                    .then(data => setitems(data))
                    .catch(err => console.log(err));
        
            }, []);
        

return(

    <>
    <div className="container-fluid mb-5 mt-3">
    <div className="row">
    {items.map((item)=>(

        <div className="col-lg-3" key={item._id}>
            <div className="card rounded-5">
                <img src={item.imageurl}
                style={{height:"220px",objectFit:"cover"}}

                
                />
                

                <div className="card-body">
                    <h4 className="text-white mt-1 mb-3">{item.title}</h4><hr className="text-white"></hr>
                    <p className="text-white ">{item.description.replace(/<[^>]+>/g,'').substring(0,100)  }...</p>
                    <h5 className="text-white mb-3">{item.category}</h5>
                    <div className="col-lg-6">
                    <div className="border rounded-4 text-center">
                   <Link className=""to={`/blogDetails/${item._id}`} >View Details</Link><i className="bi bi-caret-right-fill text-primary " ></i>
                </div>
                </div>
                 </div>

                 </div>
                    


            </div>


    )
    )}



    </div>




    </div>
    
    
    
    
    </>



)


    
    
}