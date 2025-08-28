import { Route, Routes } from "react-router-dom";

import Home from "../pages/Home";
import Contact from "../pages/Contact";
import User from "../pages/User";
import Login from "../pages/Login";
import About from "../pages/About";
export default function AllRoutes() {
  return (
    <div style={{ textAlign: "center" }}>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/contact" element={<Contact />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/user" element={<User />}></Route>
      </Routes>
    </div>
  );
}
