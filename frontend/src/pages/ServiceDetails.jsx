
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./ServiceDetails.css";

export default function ServiceDetails() {

    const { id } = useParams();

    const [service, setService] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const getService = async () => {
            try {
                const response = await fetch(
                    `https://digitalagency-backend.onrender.com/api/viewService/${id}`
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Service not found");
                }

                setService(data);

            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        getService();

    }, [id]);

    if (loading) return <p className="text-center mt-5">Loading...</p>;

    if (error) return <p className="text-center mt-5">{error}</p>;

    return (
        <div className="container  textcolor ">

           
            
            <div className="row g-5 ">

                <div className="  col-lg-8">
        <div className="title mt-4 mb-4">
                    <h2>{service.title}</h2>
                    </div>

                    <div
                        className=" description mt-3"
                        dangerouslySetInnerHTML={{
                            __html: service.description
                        }}
                    />

                    <img
                        src={service.imageurl}
                        alt={service.title}
                        className="img-fluid rounded-4 mt-5 mb-3"
                    />

                </div>
                </div>
                <h1 className="page-ending-line"></h1>
</div>
    );
}
