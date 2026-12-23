
import React, { useState } from "react";
import "./AddService.css";

export default function AddService() {

    const [formdata, setFormdata] = useState({
        title: "",
        description: "",
        imageurl: ""
    });

    const [loading, setLoading] = useState(false);
    const [uploading, setUploading] = useState(false);

    // Handle Input Changes
    const handleChange = (e) => {

        setFormdata({
            ...formdata,
            [e.target.name]: e.target.value
        });

    };


    // Upload Image to Cloudinary
    const handleImage = async (e) => {

        const file = e.target.files[0];

        if (!file) return;

        const data = new FormData();

        data.append("file", file);
        data.append("upload_preset", "digitalworld");

        try {

            setUploading(true);

            const response = await fetch(
                "https://api.cloudinary.com/v1_1/fwpn32jr/image/upload",
                {
                    method: "POST",
                    body: data
                }
            );

            const result = await response.json();

            if (result.secure_url) {

                setFormdata((prev) => ({
                    ...prev,
                    imageurl: result.secure_url
                }));

                alert("Image uploaded successfully!");

            } else {

                console.log(result);
                alert(result.error?.message || "Image upload failed");

            }

        }
        catch (error) {

            console.log("Upload failed", error);
            alert("Image upload failed");

        } finally {
            setUploading(false);
        }

    };


    // Submit Service Data
    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!formdata.title || !formdata.description || !formdata.imageurl) {

            alert("Please fill all fields and upload image");
            return;

        }

        if (uploading) {
            alert("Please wait for image upload to finish");
            return;
        }

        try {

            setLoading(true);

            const response = await fetch(
                "https://digitalagency-backend.onrender.com/api/AddService",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(formdata)
                }
            );

            const result = await response.json();

            if (response.ok) {

                alert(result.message || "Service Added Successfully!");

                setFormdata({
                    title: "",
                    description: "",
                    imageurl: ""
                });

                e.target.reset();

            } else {

                alert(result.message || result.error || "Failed to add service");

            }

        }
        catch (error) {

            console.log(error);
            alert("Error adding service");

        } finally {

            setLoading(false);

        }

    };


    return (

        <div className="add-service-container">

            <div className="add-service-heading">

                <h2>Add Service</h2>

                <p>Add a new service to your portfolio website.</p>

            </div>


            <div className="add-service-card">

                <form onSubmit={handleSubmit}>

                    {/* SERVICE TITLE */}

                    <div className="service-form-group">

                        <label>Service Title</label>

                        <input
                            type="text"
                            name="title"
                            className="form-control"
                            placeholder="Enter Service Title"
                            value={formdata.title}
                            onChange={handleChange}
                        />

                    </div>


                    {/* SERVICE DESCRIPTION */}

                    <div className="service-form-group">

                        <label>Service Description</label>

                        <textarea
                            name="description"
                            className="form-control"
                            rows="3"
                            placeholder="Enter Service Description"
                            value={formdata.description}
                            onChange={handleChange}
                        ></textarea>

                    </div>


                    {/* UPLOAD IMAGE */}

                    <div className="service-form-group">

                        <label>Upload Service Image</label>

                        <input
                            type="file"
                            accept="image/*"
                            className="form-control"
                            onChange={handleImage}
                        />

                    </div>


                    {/* IMAGE PREVIEW */}

                    {formdata.imageurl && (

                        <div className="mt-3">

                            <img
                                src={formdata.imageurl}
                                alt="Service Preview"
                                width="120"
                                className="rounded-3"
                            />

                            <p className="text-success mt-2">
                                Image uploaded successfully
                            </p>

                        </div>

                    )}


                    {/* SUBMIT BUTTON */}

                    <button
                        type="submit"
                        className="add-service-btn"
                        disabled={loading || uploading}
                    >

                        {uploading
                            ? "Uploading Image..."
                            : loading
                                ? "Adding Service..."
                                : "Add Service"
                        }

                    </button>

                </form>

            </div>

        </div>

    );

}
