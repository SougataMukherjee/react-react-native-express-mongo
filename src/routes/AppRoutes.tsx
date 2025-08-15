import { Routes, Route } from "react-router-dom";
import Home from "../page/Home/Home";
import Courses from "../page/Courses";
import Blogs from "../page/Blogs";
import About from "../page/About";
import Contact from "../page/Contact";
import FreeResources from "@/page/FreeResources";
import ResourceDetails from "@/page/ResourceDetails";
import CoursesDetails from "@/page/CoursesDetails";
import PrivateRoute from "@/components/auth/PrivateRoute";
import SignUp from "@/page/auth/SignUp";
import SignIn from "@/page/auth/SignIn";
import Dashboard from "@/page/auth/Dashboard";

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/courses" element={<Courses />} />
    <Route path="/courses/:slug" element={<CoursesDetails />} />
    <Route path="/blogs" element={<Blogs />} />
    <Route path="/free-resources" element={<FreeResources />} />
    <Route path="/free-resources/:slug" element={<ResourceDetails />} />
    <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact />} />
    {/* Auth Routes */}
    <Route path="/signup" element={<SignUp />} />
    <Route path="/signin" element={<SignIn />} />

    {/* Protected Dashboard Route */}
    <Route
      path="/dashboard"
      element={
        <PrivateRoute>
          <Dashboard />
        </PrivateRoute>
      }
    />
  </Routes>
);

export default AppRoutes;
