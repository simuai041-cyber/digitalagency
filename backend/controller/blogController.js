

const Blog = require("../model/blogModel");

exports.addBlog = async (req, res) => {
    try {
        const { title, description, imageurl, category } = req.body;

        if (!title || !description || !imageurl || !category) {
            return res.status(400).json({
                message: "Please fill all fields"
            })
        }

        const newBlog = new Blog(req.body);

        await newBlog.save();

        res.status(201).json({
            message: "Blog added successfully",
            data: newBlog
        });

    } catch (error) {
       

        res.status(500).json({
            error: error.message
        });
    }
};



exports.viewBlog = async (req, res) => {
    try{
        const blogs= await Blog.find();
         res.status(200).json(blogs);

    }
    catch(error){
        res.status(500).json({
            error:error.message
        });
    }
};

exports.viewBlogById = async (req, res) => {
    const {blogid}=req.params
    console.log(blogid)
    try{
        const blogs= await Blog.findById(blogid);
        console.log(blogs)
         res.status(200).json(blogs);

    }
    catch(error){
        res.status(500).json({
            error:error.message
        });
    }
};


exports.deleteBlog=async (req,res)=>
     {
    const{blogid}=req.params
    try{
        const data=await Blog.findByIdAndDelete(blogid)
        if(!data)
            return res.status(404).json({ 'message':"blog not found" });
            res.status(200).json({'message':'Blog Deleted'})
        
    }
        catch(error){
            console.log(error)
            res.status(500).json({error:error})
        }
};

exports.updateBlog=async (req,res)=>
     {
    const{blogid}=req.params
    try{
        const data=await Blog.findByIdAndUpdate(blogid, req.body)
        if(!data)
            return res.status(404).json({ 'message':"blog not found" });
            res.status(200).json({'message':'Blog Updated'})
        
    }
        catch(error){
            console.log(error)
            res.status(500).json({error:error})
        }
};
