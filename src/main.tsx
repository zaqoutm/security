import { GoogleOAuthProvider } from "@react-oauth/google";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import About from "./About.tsx";
import App from "./App.tsx";
import "./index.css";
import Login from "./Login.tsx";
import Nav from "./Nav.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Nav />
    <GoogleOAuthProvider clientId="687319783467-pgsg2o68ast39iiqkastdi7phmfbb5rg.apps.googleusercontent.com">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="about" element={<About />} />
          <Route path="login" element={<Login />} />
        </Routes>
      </BrowserRouter>
    </GoogleOAuthProvider>
  </StrictMode>
);
