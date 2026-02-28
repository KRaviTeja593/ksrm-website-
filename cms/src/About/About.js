import { Link } from "react-router-dom";
import Nav from "../Navbar/Nav";
import './About.css';
function About(){
    return(
        <>
        <Nav/>
        <h2>About KSRM</h2>
        <h3>vision</h3>
        <p>To evolve as center of repute for providing quality academic programs amalgamated with creative learning and research excellence to produce graduates with leadership qualities, ethical and human values to serve the nation.



 
            
<h3>Mission</h3>
<b>M1:</b>To provide high quality education with enriched curriculum blended with impactful teaching-learning practices.<br></br>

<b>M2:</b>To promote research, entrepreneurship and innovation through industry collaborations.<br></br>

<b>M3:</b>To produce highly competent professional leaders for contributing to Socio-economic development of region and the nation.<br></br>

The college owes its existence to the keen interest of Late Kandula Obul Reddy to develop technical education in Rayalaseema region of Andhra Pradesh. With a view to translating his noble ideal of imparting technical education into reality, a Technical Training Institute at Vempalli, Kadapa District was started in 1979 under the aegis of <b>Sri Kandula Obul Reddy </b>charities. It is in the year<b> 1980 </b>that<b> K.S.R.M. College of Engineering</b> was established to perpetuate the memory of Late Sri. Kandula Srinivasa Reddy, youngest son of Late Sri Kandula Obul Reddy. Sri Kandula Srinivasa Reddy, a brilliantstudent of III year Mechanical Engineering at Delhi College of Engineering, New Delhi, met with his untimely death in a scooter accident on 18th Oct, 1979.
The college was formally inaugurated on 14 November 1980 by Sri<b> T. Anjaiah</b>, the Chief Minister of Andhra Pradesh and it started functioning from the academic year 1980-81.
 <center><img src="https://ksrmce.ac.in/Correspondent%20Maam.JPG" width={400} height={300} alt="KSRM College"/></center>
<h3>Development :</h3>
<p>The college had its modest beginnings in 1980 with an intake of 160 students with core branches Civil Engineering, Electrical & Electronics Engineering, Electronics & Communications Engineering and Mechanical Engineering. Keeping in view the latest trends, priorities and relevance in Engineering and Technology, the Board of Management decided to start Computer Science and Engineering in 1990 commemorating the decennial year of the college. With the conserted efforts of the Management and the Successive Principals, the departments have been strengthened year after year and the intake has steadily been increased to 1080 by the year 2014.
Furthering its sphere of activity, the college started post graduate programme in CAD/CAM (ME), Geo-technical Engineering (CE) in the year 2004, Power Systems (EEE) & Computer Science and Engineering (CSE) during 2010-11 and Digital Electronics and Communication Systems (ECE) in 2011-12 respectively.
The branches have constantly been strengthened by increasing the intake from time to time. This reflects one aspect of the progress and development of the college.</p>

<h3>The Campus:</h3>
The College campus is located 7 K.M. away from Kadapa town on Kadapa to Pulivendula Highway in a calm and salubrious area of 35 acres. The College is set in a serene environment with lush greenery and fresh air. Four multi-storeyed RCC structures measuring 26,700 sqm provide accommodation for the departments. The College has dedicated electric power feeder and 250 KVA substation. Other capital resources include transport vehicles and four hostels. Excellent Bus facilities exist from Kadapa to Hyderabad, Vijayawada, Nellore, Tirupati, Kurnool, Bangalore, Chittoor and Chennai.
 
 </p>
 <center><Link to="/home"><button className="bot">Back</button></Link></center>
           </>
           )
}
export default About;