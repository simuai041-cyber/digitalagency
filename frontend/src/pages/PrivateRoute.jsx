import {Navigate, Outlet} from "react-router-dom";
import { useAuth } from "../AuthProvider";


export default function PrivateRoute()
{
    const {token}=useAuth()
    return token? <Outlet/> : <Navigate to="/admin"/>;
}