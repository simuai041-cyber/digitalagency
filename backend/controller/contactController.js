const contactModel=require('../model/contactModel')

const contactController=async(req, res)=>{
    console.log(req.body)
     const{name,email,subject,message}=req.body
    if (!name|| !email|| !subject){
        console.log("please fill the required details")
        return res.status(400).json({'message':'please fill the required details'})
    }
    try{
       
        const contactdata=new contactModel (req.body)
        await contactdata.save()
        return res.status(200).json({'message':'feedback submitted'})
    }
    catch(err)
    {
        console.log(err)
        return res.status(500).json({'error':err})
    }
}  

const viewfeedback=async(req, res)=>{
try{

 data=await contactModel.find()
 res.status(200).json(data)
}

catch(err)
{
    console.log(err)
return res.status(500).json({'error':err})

}

}


module.exports={contactController, viewfeedback }