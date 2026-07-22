import { Routes, Route } from "react-router-dom";


// ==========================
// MAIN PAGE
// ==========================

import MainDashboard from "../pages/main/MainDashboard";
import About from "../pages/main/About";



// ==========================
// AUTH PAGES
// ==========================

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ForgotPassword from "../pages/auth/ForgotPassword";



// ==========================
// DASHBOARD
// ==========================

import Dashboard from "../pages/dashboard/Dashboard";



// ==========================
// CONTACT PAGES
// ==========================

import Contacts from "../pages/contacts/Contacts";
import AddContact from "../pages/contacts/AddContact";
import ViewContact from "../pages/contacts/ViewContact";
import EditContact from "../pages/contacts/EditContact";



// ==========================
// CATEGORY
// ==========================

import Categories from "../pages/category/Categories";





function AppRoutes() {


    return (

        <Routes>



            {/* ==========================
                MAIN LANDING PAGE
            ========================== */}


            <Route
                path="/"
                element={<MainDashboard />}
            />



            <Route
                path="/about"
                element={<About />}
            />







            {/* ==========================
                AUTHENTICATION
            ========================== */}


            <Route
                path="/login"
                element={<Login />}
            />


            <Route
                path="/register"
                element={<Register />}
            />


            <Route
                path="/forgot-password"
                element={<ForgotPassword />}
            />








            {/* ==========================
                DASHBOARD AFTER LOGIN
            ========================== */}


            <Route
                path="/dashboard"
                element={<Dashboard />}
            />









            {/* ==========================
                CONTACTS
            ========================== */}


            <Route
                path="/contacts"
                element={<Contacts />}
            />


            <Route
                path="/contacts/add"
                element={<AddContact />}
            />


            <Route
                path="/contacts/view/:id"
                element={<ViewContact />}
            />


            <Route
                path="/contacts/edit/:id"
                element={<EditContact />}
            />









            {/* ==========================
                CATEGORIES
            ========================== */}


            <Route
                path="/categories"
                element={<Categories />}
            />







            {/* ==========================
                FALLBACK
            ========================== */}


            <Route
                path="*"
                element={<Login />}
            />



        </Routes>

    );

}


export default AppRoutes;