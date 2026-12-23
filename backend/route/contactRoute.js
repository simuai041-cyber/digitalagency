const express=require('express')
const router=express.Router()
   

const {contactController, viewfeedback }=require('../controller/contactController')

router.post('/insertcontact', contactController)
router.get('/viewfeedback',viewfeedback)







module.exports=router


//get
//post
//put
//delete

