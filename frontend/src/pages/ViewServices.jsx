
import { useEffect, useState } from "react";
import "./ServiceDetails.css";

export default function ViewServices() {

    const [services, setServices] = useState([]);

    const getServices = async () => {
        try {
            const response = await fetch(
                "https://digitalagency-backend.onrender.com/api/viewServices"
            );

            const data = await response.json();

            if (response.ok) {
                setServices(data);
            }

        } catch (error) {
            console.log("Error fetching services:", error);
        }
    };

    useEffect(() => {
        getServices();
    }, []);

    return (
        <div className="container-fluid p-4">

            <h2 className="mb-4">View Services</h2>

            <div className="row">

                {services.length === 0 ? (
                    <p>No services added yet.</p>
                ) : (

                    services.map((service) => (

                        <div className="col-lg-4 mb-4" key={service._id}>

                            <div className="card h-100 p-3 rounded-4">

                                <img
                                    src={service.imageurl}
                                    alt={service.title}
                                    className="card-img-top rounded-3"
                                    style={{
                                        height: "200px",
                                        objectFit: "cover"
                                    }}
                                />

                                <div className="card-body">

                                    <h5>{service.title}</h5>

                                    <div
                                        dangerouslySetInnerHTML={{
                                            __html: service.description
                                        }}
                                    />

                                </div>

                            </div>

                        </div>

                    ))

                )}

            </div>

        </div>
    );
}
