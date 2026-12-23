const adminModel=require('../model/loginModel')
const jwt=require("jsonwebtoken")
const bcrypt=require("bcrypt")
const SignUpController = async (req, res) => {
        console.log(req.body)
        try {
            const { name, lastname, username, email, password, confirmPass } = req.body;

            if (!name || !lastname || !username || !email || !password || !confirmPass) {
                return res.status(400).json({
                    message: "All fields are required"
                });
            }
            if (password !== confirmPass) {
                return res.status(400).json({
                    message: "Password does not match"
                });
            }

            // Check existing email or username
            const existingUser = await adminModel.findOne({
                $or: [
                    { email },
                    { username }
                ]
            });

            if (existingUser) {
                return res.status(400).json({
                    message: "Email or Username already exists"
                });
            }

            // Hash password
            const hashedPassword = await bcrypt.hash(password, 10);

            const newUser = new adminModel({
                name,
                lastname,
                username,
                email,
                password: hashedPassword,
                role: "user"
            });

            await newUser.save();
            res.status(201).json({
                message: "Registration Successful"
            });

        } catch (error) {
            res.status(500).json({
                message: error.message
            });
        }
    };


const loginController=async(req,res)=>{
    const{username,password}=req.body;
    if(!username||!password){
        return res.status(400).json({message:"email and password are required"});

    }

    const user=await adminModel.findOne({username});
    if(!user){
        return res.status(401).json({message:"invalid username"});

    }

    const isMatch=await bcrypt.compare(password,user.password);
    if(!isMatch)
        return res.status(401).json({message:"invalid password"});

    const token=jwt.sign(
        {id:user._id,username:user.username},
        process.env.JWT_SECRET,
        {expiresIn:"1h"}

    );
    res.json({
        message:"Login Successfully",
        data:{
            user:{id:user._id,username: user.username,email:user.email},
        },
        token,
    });

}
module.exports={loginController, SignUpController}