const express=require('express')
const router=express.Router()

const {loginController, SignUpController}=require('../controller/loginController')


router.post('/login', loginController)
router.post('/SignUp',SignUpController)

module.exports=router