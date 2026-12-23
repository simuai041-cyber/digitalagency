export default function CardsDiv(props)
{
return(
    

    
  <div className=''>
    <div className='card rounded-5   '>
      <div className='d-flex p-3 gap-4 '>
        
        <img className="rounded-4" src={props.image} height={70} width={80} />
        <div className='clientdetails'>
          <h5 className="">{props.name}</h5>
          <p className="">{props.designation}</p>
          <i className='bi bi-star-fill text-warning'></i>
          <i className='bi bi-star-fill text-warning'></i>
          <i className='bi bi-star-fill text-warning'></i>
          <i className='bi bi-star-fill text-warning'></i>
          <i className='bi bi-star-fill text-warning'></i>
        </div>
      </div>
      <div className='card-body'>
        <p className="">{props.para}</p>
        <div className='card-footer'><hr></hr>
          <div className=' d-flex justify-content-between '>
            
            <h8 className="innovate"><i class="bi bi-building me-2"></i>{props.heading}</h8>
            <h7 className="verified "><i class="bi bi-patch-check-fill me-1"></i>Verified</h7>
          </div>
        </div>
      </div>
      
    </div>
  </div>





    )

}