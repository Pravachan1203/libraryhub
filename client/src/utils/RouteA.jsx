import { Route, Routes } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import Books from "../pages/Books";
import ReadingList from "../pages/ReadingList";
import Admin from "../pages/Admin";

function RouteA(){
    return (
        <Routes> 
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/books" element={<Books />} />
            <Route path="/reading-list" element={<ReadingList />} />
            <Route path="/admin" element={<Admin />} />
        </Routes>
    )
}

export default RouteA;