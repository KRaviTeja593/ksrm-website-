import { Link } from "react-router-dom";
import './Nav.css';
function Nav(){
    return(
        <>
        
        <nav className="navbar">           
            <ul className="links">
                
               <Link to="/home"><button >Home</button></Link>
               <Link to="/Department"><button >Departments</button></Link>
                <Link to="/about"><button >About</button></Link>
                <Link to="/contact"><button >Contact</button></Link>
                <Link to="/login"><button>Login</button></Link>
                <Link to="/signup"><button >Signup</button></Link>
                </ul>
        </nav>
        
        </>
    )
}
export default Nav;