import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Solutions from "./pages/Solutions";
import Formations from "./pages/Formations";
import Projets from "./pages/Projets";
import Actualites from "./pages/Actualites";
import Contact from "./pages/Contact";
import Ingenierie from "./pages/Ingenierie";
import Apropos from "./pages/Apropos";
import Profile from "./pages/Profile";
import EditProfile from "./pages/EditProfile";
import ChangePassword from "./pages/ChangePassword";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import OtpVerification from "./pages/OtpVerification";


import "../css/app.css"; // ✅ Tailwind
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./i18n";

function App() {
    return (
        <BrowserRouter>
            <MainLayout>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/client/dashboard" element={<Dashboard />} />
                    <Route path="/solutions" element={<Solutions />} />
                    <Route path="/formations" element={<Formations />} />
                    <Route path="/projets" element={<Projets />} />
                    <Route path="/actualites" element={<Actualites />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/verify-otp" element={<OtpVerification />} />

                    <Route path="/ingenierie" element={<Ingenierie />} />
                    <Route path="/apropos" element={<Apropos />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/profile/edit" element={<EditProfile />} />
                    <Route path="/profile/password" element={<ChangePassword />} />
                    <Route path="/forgot-password" element={<ForgotPassword />} />
                    <Route path="/reset-password" element={<ResetPassword />} />
                    <Route path="/reset-password/:token" element={<ResetPassword />} />
                </Routes>
            </MainLayout>
        </BrowserRouter>
    );
}

ReactDOM.createRoot(document.getElementById("react-root")).render(<App />);