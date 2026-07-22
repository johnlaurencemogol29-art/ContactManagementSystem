import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    Bell,
    Users,
    Folder,
    User
} from "lucide-react";

import Sidebar from "../../components/layout/Sidebar";
import dashboardService from "../../services/dashboardService";

import "../../assets/css/dashboard.css";


function Dashboard() {

    const navigate = useNavigate();

    const [user, setUser] = useState(null);

    const [stats, setStats] = useState({

        totalUsers: 0,
        totalContacts: 0,
        totalCategories: 0,
        recentContacts: []

    });


    // ==========================================
    // Check Logged-in User
    // ==========================================

    useEffect(() => {

        const storedUser = localStorage.getItem("user");


        if (!storedUser) {

            navigate("/");

            return;

        }


        try {

            setUser(JSON.parse(storedUser));

        } catch (error) {

            localStorage.removeItem("user");

            navigate("/");

        }


    }, [navigate]);



    // ==========================================
    // Load Dashboard Statistics
    // ==========================================

    const loadStatistics = async () => {

        try {


            const response = await dashboardService.getStatistics();


            console.log("Dashboard API:", response.data);



            if (response.data.success) {


                setStats({

                    totalUsers:
                        response.data.data.totalUsers || 0,


                    totalContacts:
                        response.data.data.totalContacts || 0,


                    totalCategories:
                        response.data.data.totalCategories || 0,


                    recentContacts:
                        response.data.data.recentContacts || []

                });


            }


        } catch (error) {


            console.error(
                "Dashboard Error:",
                error
            );


        }

    };



    // ==========================================
    // Load Once When Page Opens
    // ==========================================

    useEffect(() => {

        loadStatistics();

    }, []);



    return (

        <div className="dashboard">


            <Sidebar />



            <main className="content">


                {/* Header */}

                <div className="dashboard-top">


                    <div>

                        <h1>

                            Welcome back, {user?.fullname} 👋

                        </h1>


                        <p>

                            Manage your contacts efficiently.

                        </p>


                    </div>



                    <div className="top-right">


                        <Bell size={22} />



                        <div className="profile">


                            <div className="avatar">

                                {user?.fullname?.charAt(0)}

                            </div>



                            <div>

                                <h4>

                                    {user?.fullname}

                                </h4>


                                <span>

                                    {user?.role}

                                </span>


                            </div>


                        </div>


                    </div>


                </div>





                {/* Dashboard Cards */}


                <div className="dashboard-cards">



                    <div className="card">


                        <Users size={35} />


                        <h2>

                            {stats.totalUsers}

                        </h2>


                        <p>

                            Total Users

                        </p>


                    </div>





                    <div className="card">


                        <Folder size={35} />


                        <h2>

                            {stats.totalCategories}

                        </h2>


                        <p>

                            Total Categories

                        </p>


                    </div>





                    <div className="card">


                        <User size={35} />


                        <h2>

                            {stats.totalContacts}

                        </h2>


                        <p>

                            Total Contacts

                        </p>


                    </div>



                </div>






                {/* Recent Contacts */}


                <div className="dashboard-section">


                    <h2>

                        Recently Added Contacts

                    </h2>



                    <div className="activity-list">


                        {

                        stats.recentContacts.length > 0 ? (


                            stats.recentContacts.map((contact)=>(


                                <div

                                    className="activity-item"

                                    key={contact.id}

                                >



                                    <div>


                                        <strong>

                                            {contact.fullname}

                                        </strong>


                                        <br />


                                        <small>

                                            {contact.email}

                                        </small>


                                    </div>




                                    <div>


                                        <small>

                                            {contact.phone}

                                        </small>


                                        <br />


                                        <small>

                                            {contact.created_at}

                                        </small>


                                    </div>



                                </div>


                            ))


                        ) : (


                            <p>

                                No contacts found.

                            </p>


                        )


                        }


                    </div>



                </div>



            </main>



        </div>


    );


}



export default Dashboard;