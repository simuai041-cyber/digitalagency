import { useEffect, useState } from "react";
import $ from "jquery";

import DataTable from "datatables.net-bs5";
import "datatables.net-bs5/css/dataTables.bootstrap5.min.css";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

export default function ViewBlog() {

    const [formdata, setFormdata] = useState({
        title: "",
        description: "",
        imageurl: "",
        category:""
    })
    const [editId, setEditId]=useState("")

    const editor=useEditor({
        extensions:[StarterKit],
        content:"",
        onUpdate:({editor})=>{
            setFormdata(prev => ({
                ...prev,
            description:editor.getHTML()
        }))
        }
    })

    const handleChange = (e) => {
        setFormdata({
            ...formdata,
            [e.target.name]: e.target.value
        })
    }
    

    const openModal=(item)=>{
        setFormdata({
            title: item.title,
        description: item.description,
        imageurl: item.imageurl,
        category:item.category
        })
        setEditId(item._id)
        
        if(editor)
        {
            editor.commands.setContent(item.description||"")
        }
    }

    // Upload Image to Cloudinary
    const handleImage = async(e)=>{

        const file = e.target.files[0];
        console.log(file)
        const data = new FormData()

        data.append("file", file);
        data.append("upload_preset", "digitalworld");

        try {

            const response = await fetch(
                "https://api.cloudinary.com/v1_1/fwpn32jr/image/upload",
                {
                    method: "POST",
                    body: data
                }
            );

            const result = await response.json();

            if (result.secure_url) {

                console.log(result.secure_url);

                setFormdata((prev) => ({
                    ...prev,
                    imageurl: result.secure_url
                }));

                alert("Image uploaded successfully!");

            } else {
                console.log(result);
                alert("Image upload failed");
            }

        }
        catch (error) {
            console.log("Upload failed", error);
            alert("Image upload failed");
        }
    };

    // Submit Blog Data
    const handleSubmit = async (e) => {

        e.preventDefault();
        console.log(formdata)

        if (!formdata.title || !formdata.description || !formdata.imageurl || !formdata.category) {
            alert("Please fill all fields and upload image");
            return;
        }

        try {

            const response = await fetch(
                "https://digitalagency-backend.onrender.com/api/updateBlog/"+editId,
                {
                    headers: {
                        "Content-Type": "application/json"
                    },
                    method: "PUT",
                    body: JSON.stringify(formdata)
                }
            );

            const result = await response.json();

            if (response.ok) {

                alert(result.message);

                setFormdata({
                    title: "",
                    description: "",
                    imageurl: "",
                    category:""
                });
                setitems(items.map(item=>
                    item._id===editId? {...item, ...formdata}:item
                ))

                document.getElementById("btnclose").click()


            }
            else {
                alert(result.message || result.error);
            }

        }
        catch (err) {
            console.log(err);
            alert("Error adding blog");
        }
    };
    


    const [items, setitems] = useState([]);

    // Fetch feedback
    useEffect(() => {

        fetch("https://digitalagency-backend.onrender.com/api/viewblog")
            .then(res => res.json())
            .then(result => setitems(result))
            .catch(err => console.log(err));

    }, []);

    // Initialize DataTable
  useEffect(() => {

    if (items.length > 0) {
        const table = new DataTable("#blogTable",{
            destroy: true,
            pageLength: 10,
            responsive: true
        });

        return () => {
            table.destroy();
        };

    }

}, [items]);

const handleDelete=async(blogid)=>{
    if(!window.confirm("Do You Want To Delete This Blog"))
        return
    try{ 
        const res=await fetch("https://digitalagency-backend.onrender.com/api/deleteBlog/"+blogid,{
            method:"delete"
        })
        const result=await res.json()
        if(res.ok)
        {
            alert(result.message|| 'Blog Deleted')
            window.location.reload()
        }
        else{
            alert(result.message||'Error in deletion')
        }
    }
    catch(error)
    {
        console.log(error)
    }
}

    return (
        <>

            <div className="messages-container">
                <div className="col-lg-12 ">

                <h2>View Blogs</h2>
                <p>Blog Details</p>

                <div className="table-responsive mt-4">

                    <table
                        id="blogTable"
                        className="messages-table table table-bordered table-striped"
                    >

                        <thead>
                            <tr>
                                <th>Sr No</th>
                                <th>Title</th>
                                <th>Description</th>
                                <th>Image</th>
                                <th>Category</th>
                                <th>Action</th>
                               
                            </tr>
                        </thead>

                        <tbody>
                            {items.map((item, i) => (
                                <tr key={item._id}>
                                    <td>{i + 1}</td>
                                    <td>{item.title}</td>
                                    <td>{item.description.replace(/<[^>]+>/g,'').substring(0,100)  }...</td>
                                     
                                    <td>
                                        <img src={item.imageurl}
                                        width="60"
                                        height="60" />
                                            
                                    </td>
                                   <td className="">{item.category}</td>
                                    <td>
                                        <button className=" btn btn-warning " data-bs-toggle="modal" data-bs-target="#editModal" onClick={()=>openModal(item)}><i className="bi bi-pencil "></i></button>
                                    <button className="btn btn-danger " onClick={()=>handleDelete(item._id)}><i className="bi bi-trash"></i></button>
                                    </td>
                                
                                </tr>
                            ))}
                        </tbody>

                    </table>



{/* <!-- Modal --> */}
<div class="modal fade" id="editModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h1 class="modal-title fs-5" id="exampleModalLabel">Edit Blog</h1>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div class="modal-body">
        <form onSubmit={handleSubmit}>
        
                                <div className="text-start mb-3">
        
                                    <label className="form-label">
                                        Enter Your Title
                                    </label>
        
                                    <input
                                        type="text"
                                        name="title"
                                        className="form-control me-3 mb-4 p-2"
                                        placeholder="Enter Blog Title"
                                        value={formdata.title}
                                        onChange={handleChange}
                                    />
        
                                </div>
        
        
                                <div className="text-start mb-3">
        
                                    <label className="form-label">
                                        Project Description
                                    </label>
        
                                    {/* <textarea
                                        name="description"
                                        className="form-control mb-4 p-2"
                                        placeholder="Description"
                                        rows="5"
                                        value={formdata.description}
                                        onChange={handleChange}
                                    /> */}
        
                                    <div style={{border: "1px solid black", padding:"10px"}}>
                                        <EditorContent editor={editor} />
                                    </div>
        
                                </div>
        
        
                                <div className="text-start mb-3">
        
                                    <label className="form-label">
                                        Upload Image
                                    </label>
        
                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="form-control p-2"
                                        onChange={handleImage}
                                    />
        
                                </div>
        
                                {formdata.imageurl && (
                                    <div className="mt-3 text-start">
                                        <img
                                            src={formdata.imageurl}
                                            alt="Blog Preview"
                                            width="120"
                                            className="rounded-3"
                                        />
                                        <p className="text-success mt-2">
                                            Image uploaded successfully
                                        </p>
                                    </div>
                                )}
        
                                 <div className="text-start mb-3 ">
        
                                    <label className="form-label">Enter Your Category </label>
        
                                    <select className="form-select" required value={formdata.category}
                                    name="category"
                                    onChange={handleChange}>
                                    <option value="">Select Category</option>
                                    <option value="Web Development">Web Development</option>
                                    <option value="Digital Marketing">Digital Marketing</option>
                                    <option value="Graphic Designing">Graphic Designing</option>
                                    <option value="Social Media Marketing">Social Media Marketing</option>
                                    <option value="Artificial Intelligence">Artificial Intelligence</option>
                                    <option value="Website Designing">Website Designing</option>
        
        
                                </select>
                                </div>
        
        
                                <div className="d-grid mt-4">
        
                                    <button
                                        type="submit"
                                        className="btn formbtn rounded-5 p-2 mb-5"
                                    >
                                        <i className="bi bi-plus-circle-fill me-2"></i>
                                        Update Blog
                                    </button>
        
                                </div>
        
                            </form>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" id="btnclose" data-bs-dismiss="modal">Close</button>
       
      </div>
    </div>
  </div>
</div>

                </div>
                </div>
            </div>

        </>
    );
}
