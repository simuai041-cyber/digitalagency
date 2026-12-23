
import { useContext, createContext, useState} from "react";

import { useNavigate } from "react-router-dom";

const Authcontext = createContext();

export default function AuthProvider({ children }) {

    const [user, setuser] = useState(null);

    const [token, settoken] = useState(
        localStorage.getItem("site") || ""
    );

    const navigate = useNavigate();

    const loginAction = async (data) => {
        try {
            const response = await fetch(
                "https://digitalagency-backend.onrender.com/api/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(data),
                }
            );

            const res = await response.json();

            if (res.data) {

                setuser(res.data.user);

                settoken(res.token);

                localStorage.setItem("site", res.token);

                navigate("/dashboard");

                return;
            }

            throw new Error(res.message || "Invalid login details");

        } catch (err) {
            console.error(err);
            alert(err.message);

        }
    };

    const logout = () => {
        setuser(null);
        settoken("");

        localStorage.removeItem("site");

        navigate("/admin");
    };

    return (
        <Authcontext.Provider
            value={{
                token,
                user,
                loginAction,
                logout
            }}
        >
            {children}
        </Authcontext.Provider>
    );
}

export const useAuth = () => {
    return useContext(Authcontext);
};
