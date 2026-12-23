
import { useState } from "react";
import "./AddBlog.css";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

export default function AddBlog() {

    const [formdata, setFormdata] = useState({
        title: "",
        description: "",
        imageurl: "",
        category:""
    })

    const editor=useEditor({
        extensions:[StarterKit],
        content:"",
        onUpdate:({editor})=>{
            setFormdata({
            ...formdata,
            description:editor.getHTML()
        })
        }
    })

    const handleChange = (e) => {
        setFormdata({
            ...formdata,
            [e.target.name]: e.target.value
        })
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

        if (!formdata.title || !formdata.description || !formdata.imageurl || !formdata.category) {
            alert("Please fill all fields and upload image");
            return;
        }

        try {

            const response = await fetch(
                "https://digitalagency-backend.onrender.com/api/addBlog",
                {
                    headers: {
                        "Content-Type": "application/json"
                    },
                    method: "POST",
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
    


    return (
        <>
            <div className="row ">

                <div className="blog-form col-lg-7  border ms-4 text-center rounded-5">

                    <div className="col-lg-3 mx-auto">
                        <div className="form-icon mt-4 rounded-4">
                            <i className="bi bi-image-fill"></i>
                        </div>
                    </div>

                    <h3 className="new-project mt-4 mb-5">
                        Add New Project
                    </h3>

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
                                Add Blog
                            </button>

                        </div>

                    </form>

                </div>

            </div>
        </>
    );
}
