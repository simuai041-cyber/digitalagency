
import React from "react";
import { Link } from "react-router-dom";

export default function ServiceDiv(props) {

    return (
        <div className="col-lg-4 col-md-6">
<div class="service-card">
              <div class="service-icon">
                <i class={props.icon}></i>
              </div>
              <h4>{props.title}</h4>
              <p>{props.para}</p>
            {props.popular?
              <div class="service-badge">Most Popular</div>
              :""}

              <Link to="/services" class="service-link">
                <span>Learn More</span>
                <i class="bi bi-arrow-right"></i>
              </Link>
            </div>
            {/* <div className="service-card h-100">

                <div className="cardimg">
                    <img
                        src={props.image}
                        width="100%"
                    />
                </div>

                <div className="service-content">

                    <h4 className="fw-bold">
                        {props.title}
                    </h4>

                    <div
                        className="text-muted"
                        dangerouslySetInnerHTML={{
                            __html: props.description
                        }}
                    />

                    <a href={props.link || "#"} className="service-link">
                        Read More
                        <i className="bi bi-arrow-right ms-2"></i>
                    </a>

                </div>

            </div> */}

        </div>
    );
}
