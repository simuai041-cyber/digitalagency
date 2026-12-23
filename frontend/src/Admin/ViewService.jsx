
import React, { useEffect, useState } from "react";
import "./ViewService.css";


export default function ViewService() {

    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);

    // EDIT STATES
    const [editId, setEditId] = useState(null);

    const [editData, setEditData] = useState({
        title: "",
        description: "",
        imageurl: ""
    });


    // FETCH SERVICES
    const fetchServices = async () => {

        try {
            const response = await fetch(
                "https://digitalagency-backend.onrender.com/api/viewService"
            );

            const data = await response.json();

            if (response.ok) {
                setServices(data);
            }

        } catch (error) {
            console.log("Error fetching services:", error);

        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        fetchServices();
    }, []);


    // DELETE SERVICE
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this service?"
        );

        if (!confirmDelete) return;

        try {
            const response = await fetch(
                `https://digitalagency-backend.onrender.com/api/deleteService/${id}`,
                {
                    method: "DELETE"
                }
            );

            const data = await response.json();

            if (response.ok) {

                alert(data.message);

                setServices((prev) =>
                    prev.filter((service) => service._id !== id)
                );

            } else {
                alert(data.message);
            }

        } catch (error) {
            console.log(error);
            alert("Unable to delete service");
        }
    };


    // OPEN EDIT FORM
    const handleEdit = (service) => {

        setEditId(service._id);

        setEditData({
            title: service.title,
            description: service.description,
            imageurl: service.imageurl
        });
    };


    // HANDLE INPUT CHANGE
    const handleChange = (e) => {

        const { name, value } = e.target;

        setEditData({
            ...editData,
            [name]: value
        });
    };


    // CANCEL EDIT
    const handleCancel = () => {

        setEditId(null);

        setEditData({
            title: "",
            description: "",
            imageurl: ""
        });
    };


    // UPDATE SERVICE
    const handleUpdate = async (id) => {

        if (
            !editData.title.trim() ||
            !editData.description.trim() ||
            !editData.imageurl.trim()
        ) {
            alert("Please fill all fields");
            return;
        }

        try {
            const response = await fetch(
                `https://digitalagency-backend.onrender.com/api/updateService/${id}`,
                {
                    method: "PUT",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(editData)
                }
            );

            const data = await response.json();

            if (response.ok) {

                alert(data.message);

                setEditId(null);

                fetchServices();

            } else {
                alert(data.message);
            }

        } catch (error) {

            console.log(error);

            alert("Unable to update service");
        }
    };


    return (

        <div className="container-fluid py-4">

            {/* PAGE HEADING */}

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 className="fw-bold">
                        View Services
                    </h2>

                    <p className="text-muted">
                        Manage all your portfolio services.
                    </p>

                </div>

                <span className="badge bg-primary fs-6">
                    Total: {services.length}
                </span>

            </div>


            {/* LOADING */}

            {loading ? (

                <p>Loading services...</p>

            ) : services.length === 0 ? (

                // NO SERVICES

                <div className="text-center py-5 bg-light rounded-4">

                    <h5>No Services Found</h5>

                    <p className="text-muted">
                        Start by adding your first service.
                    </p>

                </div>

            ) : (

                // SERVICE CARDS

                <div className="row g-4">

                    {services.map((service) => (

                        <div
                            className="col-lg-4 col-md-6"
                            key={service._id}
                        >

                            <div className="card border-0 shadow-sm rounded-4 h-100">

                                {/* SERVICE IMAGE */}

                                <img
                                    src={
                                        editId === service._id
                                            ? editData.imageurl
                                            : service.imageurl
                                    }
                                    alt={service.title}
                                    className="card-img-top"
                                    style={{
                                        height: "210px",
                                        objectFit: "cover"
                                    }}
                                />


                                <div className="card-body p-4">

                                    {editId === service._id ? (

                                        // EDIT FORM

                                        <>

                                            <h5 className="fw-bold mb-3">
                                                Update Service
                                            </h5>


                                            {/* TITLE */}

                                            <label className="form-label">
                                                Service Title
                                            </label>

                                            <input
                                                type="text"
                                                name="title"
                                                className="form-control mb-3"
                                                value={editData.title}
                                                onChange={handleChange}
                                            />


                                            {/* DESCRIPTION */}

                                            <label className="form-label">
                                                Description
                                            </label>

                                            <textarea
                                                name="description"
                                                className="form-control mb-3"
                                                rows="5"
                                                value={editData.description}
                                                onChange={handleChange}
                                            />


                                            {/* IMAGE URL */}

                                            <label className="form-label">
                                                Image URL
                                            </label>

                                            <input
                                                type="text"
                                                name="imageurl"
                                                className="form-control mb-3"
                                                value={editData.imageurl}
                                                onChange={handleChange}
                                            />


                                            {/* SAVE BUTTON */}

                                            <button
                                                className="btn btn-success btn-sm me-2"
                                                onClick={() =>
                                                    handleUpdate(service._id)
                                                }
                                            >

                                                <i className="bi bi-check-circle me-1"></i>

                                                Save Changes

                                            </button>


                                            {/* CANCEL BUTTON */}

                                            <button
                                                className="btn btn-secondary btn-sm"
                                                onClick={handleCancel}
                                            >

                                                <i className="bi bi-x-circle me-1"></i>

                                                Cancel

                                            </button>

                                        </>

                                    ) : (

                                        // NORMAL SERVICE CARD

                                        <>

                                            <h5 className="fw-bold text-light">
                                                {service.title}
                                            </h5>


                                            <div
                                                className="text-white small service-description">
                                                    {service.description.replace(/<[^>]+>/g,'').substring(0,100)  }...</div>
                                               
                                        


                                            {/* ACTION BUTTONS */}

                                            <div className="d-flex gap-2 mt-3">

                                                {/* EDIT */}

                                                <button
                                                    className="btn btn-outline-primary btn-sm"
                                                    onClick={() =>
                                                        handleEdit(service)
                                                    }
                                                >

                                                    <i className="bi bi-pencil-square me-1"></i>

                                                    Edit

                                                </button>


                                                {/* DELETE */}

                                                <button
                                                    className="btn btn-outline-danger btn-sm"
                                                    onClick={() =>
                                                        handleDelete(service._id)
                                                    }
                                                >

                                                    <i className="bi bi-trash me-1"></i>

                                                    Delete

                                                </button>

                                            </div>

                                        </>

                                    )}

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

}
