import { Link, useLocation } from "react-router-dom";

import "../../assets/css/dashboard.css";

function Sidebar() {

    const location = useLocation();

    return (

        <div className="sidebar">

            <div className="logo">
                CMS
            </div>

            <ul>

                <li className={location.pathname === "/dashboard" ? "active" : ""}>
                    <Link to="/dashboard">
                        Dashboard
                    </Link>
                </li>

                <li className={location.pathname === "/contacts" ? "active" : ""}>
                    <Link to="/contacts">
                        Contacts
                    </Link>
                </li>

                <li className={location.pathname === "/categories" ? "active" : ""}>
                    <Link to="/categories">
                        Categories
                    </Link>
                </li>

                <li>
                    <Link to="/">
                        Logout
                    </Link>
                </li>

            </ul>

        </div>

    );
}

export default Sidebar;