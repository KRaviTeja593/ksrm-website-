import { Link } from "react-router-dom";
import Nav from "./Navbar/Nav";
import './Signup.css';
import { useState } from "react";
function Signup() {
    const[formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.name && formData.email && formData.password) {
            alert("Signup successful!");
        } else {
            alert("Please fill in all fields.");
        }
    }
    return(
        <>
        <Nav/>
        <div className="signup-container">
            <form className="signup-form" onSubmit={handleSubmit}>
        <h2>Signup page</h2>
        <b>Name:</b><input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="enter name"/><br/>
        <b>Email:</b><input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="enter email"/><br/>
        <b>Password:</b><input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="enter password"/><br/>
        <Link to="/Login"><button type="submit">signup</button></Link>
        </form>
        </div>
        </>
    )
}
export default Signup;