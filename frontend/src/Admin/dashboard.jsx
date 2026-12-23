
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./dashboard.css";

function Dashboard() {

    const [stats, setStats] = useState({
        totalProjects: 0,
        activeServices: 0,
        newMessages: 0,
        portfolioItems: 0
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // FETCH DASHBOARD DATA
    const getDashboardData = async () => {

        try {

            const response = await fetch(
                "https://digitalagency-backend.onrender.com/api/dashboard/stats"
            );

            if (!response.ok) {
                throw new Error("Unable to fetch dashboard data");
            }

            const data = await response.json();

            setStats({
                totalProjects: data.totalProjects ?? 0,
                activeServices: data.activeServices ?? 0,
                newMessages: data.newMessages ?? 0,
                portfolioItems: data.portfolioItems ?? 0
            });

        } catch (err) {

            console.error(err);
            setError("Failed to load dashboard data");

        } finally {

            setLoading(false);

        }
    };


    // LOAD DATA WHEN DASHBOARD OPENS
    useEffect(() => {
        getDashboardData();
    }, []);


    return (

        <div className="dashboard">

            <h1>Dashboard</h1>

            <p className="subtitle">
                Welcome back! Here's an overview of your workspace.
            </p>

            {error && (
                <p className="error">
                    {error}
                </p>
            )}


            <div className="cards">

                {/* TOTAL PROJECTS */}

                <Link
                    to="/dashboard/projects"
                    className="dashboard-card-link"
                >

                    <div className="dashboard-card">

                        <div className="card-icon purple">
                            <i className="bi bi-folder-fill"></i>
                        </div>

                        <h2>
                            {loading ? "..." : stats.totalProjects}
                        </h2>

                        <p>Total Projects</p>

                    </div>

                </Link>


                {/* ACTIVE SERVICES */}

                <Link
                    to="/dashboard/ViewServices"
                    className="dashboard-card-link"
                >

                    <div className="dashboard-card">

                        <div className="card-icon green">
                            <i className="bi bi-briefcase-fill"></i>
                        </div>

                        <h2>
                            {loading ? "..." : stats.activeServices}
                        </h2>

                        <p>Active Services</p>

                    </div>

                </Link>


                {/* NEW MESSAGES */}

                <Link
                    to="/dashboard/messages"
                    className="dashboard-card-link"
                >

                    <div className="dashboard-card">

                        <div className="card-icon orange">
                            <i className="bi bi-chat-left-dots-fill"></i>
                        </div>

                        <h2>
                            {loading ? "..." : stats.newMessages}
                        </h2>

                        <p>New Messages</p>

                    </div>

                </Link>


                {/* PORTFOLIO ITEMS */}

                <Link
                    to="/dashboard/portfolio"
                    className="dashboard-card-link"
                >

                    <div className="dashboard-card">

                        <div className="card-icon blue">
                            <i className="bi bi-images"></i>
                        </div>

                        <h2>
                            {loading ? "..." : stats.portfolioItems}
                        </h2>

                        <p>Portfolio Items</p>

                    </div>

                </Link>

            </div>

        </div>

    );

}

export default Dashboard;
