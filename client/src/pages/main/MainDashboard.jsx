import { Link } from "react-router-dom";

import {
    Users,
    Folder,
    ArrowRight
} from "lucide-react";

import "../../assets/css/mainDashboard.css";


function MainDashboard(){

return(

<div className="main-dashboard">


{/* NAVBAR */}

<nav className="navbar">


<h2 className="logo">

CMS<span>.</span>

</h2>



<div className="nav-links">


<a href="#">
Home
</a>


<Link to="/about">
    About
</Link>


<Link to="/login">

<button>
Login
</button>

</Link>


</div>


</nav>





{/* HERO SECTION */}

<section className="hero">


<div className="hero-content">


<h1>

Manage Your Contacts

<br/>

<span>
Smarter. Faster. Easier.
</span>

</h1>



<p>

A modern Contact Management System
that helps you store, organize, and
manage your contacts efficiently.

</p>




<Link to="/login">


<button className="start-btn">

Get Started

<ArrowRight size={20}/>


</button>


</Link>



</div>





<div className="hero-image">


<Users size={90}/>


<h3>

Contact Management

</h3>


<p>

Everything you need to manage
your contacts in one place.

</p>



</div>



</section>






{/* FEATURES SECTION */}


<section className="features">



<h2>
System Features
</h2>




<div className="feature-container">



<div className="feature-card">


<Users size={45}/>


<h3>
Contacts
</h3>


<p>

Add, update, delete, and manage
your contacts easily.

</p>


</div>






<div className="feature-card">


<Folder size={45}/>


<h3>
Categories
</h3>


<p>

Organize your contacts into
different groups and categories.

</p>


</div>




</div>



</section>






{/* FOOTER */}


<footer>


<p>

© 2026 Contact Management System

</p>


</footer>



</div>

)

}


export default MainDashboard;