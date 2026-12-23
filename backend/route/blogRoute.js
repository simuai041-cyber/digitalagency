
const express = require('express');
const router = express.Router();

const { addBlog,viewBlog, deleteBlog,viewBlogById, updateBlog } = require("../controller/blogController");

router.post('/addBlog', addBlog);
router.get('/viewblog',viewBlog);
router.get('/viewBlogById/:blogid',viewBlogById);
router.delete('/deleteBlog/:blogid',deleteBlog);
router.put('/updateBlog/:blogid',updateBlog);
module.exports = router;
