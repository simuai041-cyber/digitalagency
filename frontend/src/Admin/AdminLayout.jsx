
import React, { useState } from "react";
import { Outlet, Link } from "react-router-dom";
import "./dashboard.css";
import "./adminlayout.css";
import { useAuth } from "../AuthProvider";

export default function AdminLayout() {
    const auth=useAuth()
    const handleLogout=()=>{
        auth.logout()
    }

    const [open, setOpen] = useState(false);
    const [blogOpen, setBlogOpen] = useState(false);

    return (
        <div className="container-fluid">
            <div className="row">

                {/* Mobile Menu Button */}
                <div className="mobile-header">
                    <h3 className="logo">Clarity</h3>

                    <button
                        className="btn btn-dark"
                        onClick={() => setOpen(!open)}
                    >
                        <i className="bi bi-list"></i>
                    </button>
                </div>

                {/* Sidebar */}
                <div className={`col-lg-2 sidebar ${open ? "show" : ""}`}>

                    <h3 className="logo mb-5">
                        <i className="bi bi-grid-1x2-fill"></i> Clarity
                    </h3>

                    <p className="menu-title">MAIN MENU</p>

                    <ul className="nav flex-column">

                        <li>
                            <Link to="/dashboard" className="nav-link" onClick={() => setOpen(false)}>
                                <i className="bi bi-house-door"></i> Dashboard
                            </Link>
                        </li>

                        <li>
                            <Link to="/dashboard/profile" className="nav-link" onClick={() => setOpen(false)}>
                                <i className="bi bi-person"></i> Profile
                            </Link>
                        </li>

                        
<li className="nav-item">

    <a
        className="nav-link collapsed"
        data-bs-toggle="collapse"
        href="#service-nav"
    >
        <i className="bi bi-briefcase"></i>
        <span>Services</span>
        <i className="bi bi-chevron-down ms-auto"></i>
    </a>

    <ul
        id="service-nav"
        className="nav-content collapse"
        data-bs-parent="#sidebar-nav"
    >

        <li>
            <Link to="/dashboard/AddService">
                <i className="bi bi-plus-circle"></i>
                <span>Add Service</span>
            </Link>
        </li>

        <li>
            <Link to="/dashboard/ViewServices">
                <i className="bi bi-eye"></i>
                <span>View Services</span>
            </Link>
        </li>

    </ul>

</li>

                        <li>
                            <Link to="/dashboard/projects" className="nav-link" onClick={() => setOpen(false)}>
                                <i className="bi bi-folder"></i> Projects
                            </Link>
                        </li>

                        <li>
                            <Link to="/dashboard/portfolio" className="nav-link" onClick={() => setOpen(false)}>
                                <i className="bi bi-images"></i> Portfolio
                            </Link>
                        </li>

                        <li>
                            <Link to="/dashboard/messages" className="nav-link" onClick={() => setOpen(false)}>
                                <i className="bi bi-chat-dots"></i> Messages
                            </Link>
                        </li>

                        {/* Admin Blog */}
                        <li>
                            <button
                                className="nav-link blog-btn"
                                onClick={() => setBlogOpen(!blogOpen)}
                            >
                                <i className="bi bi-journal-text"></i> Admin Blog
                                <i className={`bi ${blogOpen ? "bi-chevron-up" : "bi-chevron-down"} ms-auto`}></i>
                            </button>
                        </li>

                        {blogOpen && (
                            <>
                                <li>
                                    <Link to="/dashboard/AddBlog" className="nav-link sub-link" onClick={() => setOpen(false)}>
                                        <i className="bi bi-plus-circle"></i> Add Blog
                                    </Link>
                                </li>

                                <li>
                                    <Link to="/dashboard/viewBlog" className="nav-link sub-link" onClick={() => setOpen(false)}>
                                        <i className="bi bi-eye"></i> View Blog
                                    </Link>
                                </li>
                            </>
                        )}
                        

                    </ul>

                    <p className="menu-title mt-4">GENERAL</p>

                    <ul className="nav flex-column">

                        <li>
                            <Link to="/dashboard/settings" className="nav-link" onClick={() => setOpen(false)}>
                                <i className="bi bi-gear"></i> Settings
                            </Link>
                        </li>

                        <li>
                            <a href="javascript:void(0)" className="nav-link" onClick={handleLogout}>
                                <i className="bi bi-box-arrow-right"></i> Logout
                            </a>
                        </li>

                    </ul>

                </div>

                {/* Main Content */}
                <div className="col-lg-10 main-content">
                    <Outlet />
                </div>

            </div>
        </div>
    );
}

