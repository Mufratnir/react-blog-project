import {BrowserRouter, Route, Routes, } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import NotFound from "./pages/404.jsx";
import './index.css'
import ForgotPass from "./pages/ForgotPass.jsx";

function App() {

    return (
        <>

            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/Login" element={<Login/>}/>
                    <Route path="/signup" element={<Signup/>}/>
                    <Route path="/ForgotPass" element={<ForgotPass/>}/>
                    <Route path="*" element={<NotFound/>}/>

                </Routes>
            </BrowserRouter>
        </>
    );
}

export default App
