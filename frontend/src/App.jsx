
import './App.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Layout from './pages/Layout';
import Contact from './pages/Contact';
import About from './pages/About';
import Team from './pages/Team';
import Admin from './admin/admin';

import Dashboard from './Admin/Dashboard';
import AdminLayout from './Admin/AdminLayout';
import Messages from './Admin/Messages';
import AddBlog from './Admin/AddBlog';
import ViewBlog from './Admin/ViewBlog';
import AddService from './Admin/AddService';
import ViewService from './Admin/ViewService';

import Blog from './pages/Blog';
import Services from './pages/services';
import BlogDetails from './pages/BlogDetails';
import ServiceDetails from './pages/ServiceDetails';

import AuthProvider from './AuthProvider';
import PrivateRoute from './pages/PrivateRoute';
import Signup from './pages/Signup';

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>

                    {/* Public Pages */}
                    <Route path="/" element={<Layout />}>
                        <Route index element={<Home />} />
                        <Route path="about" element={<About />} />
                        <Route path="contact" element={<Contact />} />
                        <Route path="Team" element={<Team />} />
                        <Route path="blog" element={<Blog />} />
                        <Route path="services" element={<Services />} />
                        <Route path="blogDetails/:blogid" element={<BlogDetails />} />
                        <Route path="service-details/:id" element={<ServiceDetails />} />
                    </Route>

                    {/* Login and Signup */}
                    <Route path="/Admin" element={<Admin />} />
                    <Route path="/Signup" element={<Signup />} />

                    {/* Protected Admin Pages */}
                    <Route element={<PrivateRoute />}>
                        <Route path="/dashboard" element={<AdminLayout />}>

                            {/* Dashboard Home */}
                            <Route index element={<Dashboard />} />

                            {/* Messages */}
                            <Route path="messages" element={<Messages />} />

                            {/* Blog Management */}
                            <Route path="addBlog" element={<AddBlog />} />
                            <Route path="ViewBlog" element={<ViewBlog />} />

                            {/* Service Management */}
                            <Route path="AddService" element={<AddService />} />
                            <Route path="ViewServices" element={<ViewService />} />

                        </Route>
                    </Route>

                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
