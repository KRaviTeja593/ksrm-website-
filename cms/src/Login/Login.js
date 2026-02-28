import { Link } from "react-router-dom";
import Nav from "../Navbar/Nav";
import './Login.css';
import { useState } from "react";
function Login(){
    const[email, setEmail] = useState("");
    const[password, setPassword] = useState("");
    const handleSubmit = (e) => {e.preventDefault();
        if (email === "admin@gmail.com" && password === "admin123") {
            alert("Login successful!");
        } else {
            alert("Invalid email or password");
        }
    };
    return(
    <>
    <Nav/>
    <div className="login-container">
        <form className="login-form" onSubmit={handleSubmit}>
    <h2>Login page:</h2>
     <b>Email:</b><input type="email" placeholder="enter email" value={email} onChange={(e) => setEmail(e.target.value)}></input><br></br>
     <b>Password:</b><input type="password" placeholder="enter password" value={password} onChange={(e) => setPassword(e.target.value)}></input><br></br>
     <Link to="/home"><button type="submit">Login</button></Link>
     </form>
     </div>
    </>
    )
}
export default Login;