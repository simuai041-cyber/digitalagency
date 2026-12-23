export default function Leadership(props)
{
return(
    



<div className='row pnpm-4 ms-4 me-4 mt-5 mb-5'>
    <div className='card rounded-5   '>
      <div className='leader'>
   
        <img src={props.image} height={200} width={350} />
        
      </div>
      <div className='card-body'>
        <h5 className=" propsname text-white  ">{props.name}</h5>
          <p className="designations">{props.designation}</p>
        <p className="props-para">{props.para}</p>
        <div className='card-footer'><hr></hr>
          <div className=' d-flex icons '>
          
            <i className= {props.icon}></i>
            
            <div className="icons ms-5">
            <i className={props.icon2}></i>
            </div>

            </div>
            
          
        </div>
      </div>
      
    </div>
  </div>













)



}
