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

import "./styles/global.css"; // chemin relatif selon ton structure
import "@fortawesome/fontawesome-free/css/all.min.css";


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
                     <Route path="/ingenierie" element={<Ingenierie />} />
                     <Route path="/apropos" element={<Apropos />} />
                     <Route path="/profile" element={<Profile />} />
                </Routes>
            </MainLayout>
        </BrowserRouter>
    );
}

ReactDOM.createRoot(document.getElementById("react-root")).render(<App />);