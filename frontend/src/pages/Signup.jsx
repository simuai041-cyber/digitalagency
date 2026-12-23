
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {

    const navigate = useNavigate();

    const [formdata, setFormdata] = useState({
        name: "",
        lastname: "",
        username: "",
        email: "",
        password: "",
        confirmPass: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormdata({
            ...formdata,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formdata.password !== formdata.confirmPass) {
            alert("Password does not match");
            return;
        }

        try {
            setLoading(true);

            const response = await fetch(
                "https://digitalagency-backend.onrender.com/api/Signup",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(formdata)
                }
            );

            const data = await response.json();

            if (response.ok) {
                alert(data.message);
                navigate("/admin");
            } else {
                alert(data.message || "Registration Failed");
            }

        } catch (error) {
            console.log(error);
            alert("Registration Failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-page">

            <div className="row">
                <h1>Welcome to Digital World.</h1>
            </div>

            <form onSubmit={handleSubmit}>

                <div className="row">

                    <input
                        type="text"
                        placeholder="First Name*"
                        name="name"
                        value={formdata.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        placeholder="Last Name*"
                        name="lastname"
                        value={formdata.lastname}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        placeholder="User Name*"
                        name="username"
                        value={formdata.username}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        placeholder="Email Id*"
                        name="email"
                        value={formdata.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Password*"
                        name="password"
                        value={formdata.password}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Confirm Password*"
                        name="confirmPass"
                        value={formdata.confirmPass}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? "Registering..." : "Register"}
                    </button>

                    <p className="register-login-text">
                        Already have an account..?

                        <span className="loginLink">
                            <Link to="/admin">Login</Link>
                        </span>
                    </p>

                </div>
            </form>
        </div>
    );
}
