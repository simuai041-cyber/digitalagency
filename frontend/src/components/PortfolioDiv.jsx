
export default function PortfolioDiv(props) {

    return (
        <div className="col-lg-4 col-md-6 mb-4">

            <div className="portfolio-card rounded-5">

                <img
                    className="image-props"
                    src={props.image}
                    alt={props.title}
                />

                <div className="card-body p-4">

                    <div className="d-flex justify-content-between align-items-center">

                        <button className="props-designs rounded-5">
                            {props.designing}
                        </button>

                        <h6 className="text-warning mb-0">
                            <i className="bi bi-star-fill me-2"></i>
                            {props.rating}
                        </h6>

                    </div>

                    <div className="mt-4">

                        <h5 className="text-white mb-3">
                            {props.title}
                        </h5>

                        <p className="text-colors">
                            {props.para}
                        </p>

                    </div>

                    <div className="d-flex flex-wrap gap-2 mt-3">

                        {props.technologies?.map((tech, index) => (
                            <span className="tech-tags" key={index}>
                                {tech}
                            </span>
                        ))}

                    </div>

                </div>

            </div>

        </div>
    );
}
