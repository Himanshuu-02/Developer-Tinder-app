import { useState } from "react";
import NavBar from "./TinderComponents/NavBar";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Body from "./TinderComponents/Body";
import LoginPage from "./TinderComponents/LoginPage";
import Profile from "./TinderComponents/Profile";

function App() {
  return (
    <>
      <BrowserRouter basename="/">
        <Routes>
          <Route path="/" element={<Body />}>
            {/* these are the children of the body component fro display we neeed a <Outlet/> component in body component */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
