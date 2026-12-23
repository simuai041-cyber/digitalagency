
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";


export default function Services() {

    const [services, setServices] = useState([]);

    useEffect(() => {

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
                console.log(error);
            }
        };

        fetchServices();

    }, []);


    return (

        <section className="services-section py-5">

            <div className="container">

                {/* PAGE HEADING */}

                <div className="text-center mb-5">

                   

                    <h1 className="service fw-bold ">
                        Our Services
                    </h1>

                    <p className="text">
                        Explore the services we provide to help
                        your business grow.
                    </p>

                </div>


                {/* SERVICE CARDS */}

                <div className="row g-4">

                    {services.length === 0 ? (

                        <div className="col-12 text-center">
                            <p>No services available yet.</p>
                        </div>

                    ) : (

                        services.map((service) => (

                            <div
                                className="col-lg-4 col-md-6"
                                key={service._id}
                            >

                                <div className="service-card h-100">

                                    <div className="service-image">

                                        <img
                                            src={service.imageurl}
                                            alt={service.title}
                                            width="100%"
                                        />

                                    </div>

                                    <div className="service-content">

                                        <h4 className="fw-bold">
                                            {service.title}
                                        </h4>

                                      <div className="text-light">
    {service.description.replace(/<[^>]*>/g, "").substring(0, 100)}...
</div>
                                        <Link
                                            to={`/service-details/${service._id}`}
                                            className="service-link"
                                        >
                                            Read More
                                            <i className="bi bi-arrow-right ms-2"></i>
                                        </Link>

                                    </div>

                                </div>

                            </div>

                        ))

                    )}

                </div>

            </div>

        </section>
    );
}
