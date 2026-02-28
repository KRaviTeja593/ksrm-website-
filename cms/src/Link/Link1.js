import { BrowserRouter, Route ,Routes} from "react-router-dom";
import About from "../About/About";
import Department from "../Department";
import Home from "../Home/Home";
// import Landing from "../Landing/Landing";
import Contact from "../Contact/Contact";
import Login from "../Login/Login";
import Signup from "../Signup";
export default function Link1(){
    return(
        <>
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/home" element={<Home/>} />
             <Route path="/Department" element={<Department/>} />
            <Route path="/about" element={<About/>} />
            <Route path="/contact" element={<Contact/>} />
            <Route path="/login" element={<Login/>} />
            <Route path="/signup" element={<Signup/>} />
        </Routes>
        </BrowserRouter>
        </>
    )
}
