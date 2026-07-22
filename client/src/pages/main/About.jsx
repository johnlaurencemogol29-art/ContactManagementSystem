import { Link } from "react-router-dom";

import "../../assets/css/about.css";


function About() {

    return (

        <div className="about-container">


            {/* BACK TO HOME BUTTON */}

            <div className="about-header">

                <Link to="/" className="home-btn">
                    ← Back to Home
                </Link>

            </div>





            <section className="about-hero">


                <h1>
                    About Contact Management System
                </h1>


                <p>
                    Contact Management System (CMS) is a modern 
                    web-based solution designed to help individuals,
                    businesses, and organizations efficiently store,
                    organize, and manage their contact information 
                    in a secure and structured environment.
                </p>


                <p>
                    The system provides a centralized platform where 
                    users can easily manage customer details, maintain
                    accurate records, categorize contacts, and access
                    important information whenever needed.
                </p>


            </section>







            <section className="about-section">


                <h2>
                    Our Purpose
                </h2>


                <p>
                    The purpose of Contact Management System is to
                    simplify contact organization and improve data
                    accessibility. Instead of manually managing
                    records, users can efficiently maintain their
                    contacts through a reliable digital platform.
                </p>


                <p>
                    CMS helps reduce data duplication, improves
                    productivity, and provides a convenient way to
                    manage personal and professional connections.
                </p>


            </section>








            <section className="about-section">


                <h2>
                    Our Mission
                </h2>


                <p>
                    To provide a reliable, user-friendly, and secure
                    contact management solution that enables users
                    to organize information effectively and improve
                    communication management.
                </p>


            </section>








            <section className="about-section">


                <h2>
                    Our Vision
                </h2>


                <p>
                    To become a trusted digital platform for managing
                    contact information by delivering efficient,
                    innovative, and accessible technology solutions
                    for individuals and organizations.
                </p>


            </section>









            <section className="about-section">


                <h2>
                    System Features
                </h2>


                <ul>


                    <li>
                        <strong>Contact Management:</strong>
                        Add, view, update, and delete contact records
                        with ease.
                    </li>


                    <li>
                        <strong>Category Organization:</strong>
                        Group contacts into different categories for
                        faster searching and better organization.
                    </li>


                    <li>
                        <strong>User Authentication:</strong>
                        Provides secure login and account management
                        features to protect user information.
                    </li>


                    <li>
                        <strong>Centralized Database:</strong>
                        Stores contact information securely in a
                        structured database system.
                    </li>


                    <li>
                        <strong>Efficient Data Management:</strong>
                        Helps users maintain accurate records and
                        improve productivity.
                    </li>


                    <li>
                        <strong>User-Friendly Interface:</strong>
                        Designed with a simple and responsive interface
                        for better user experience.
                    </li>


                </ul>


            </section>









            <section className="about-section">


                <h2>
                    Benefits of Using CMS
                </h2>


                <ul>


                    <li>
                        Saves time by providing faster access to
                        contact information.
                    </li>


                    <li>
                        Improves organization of personal and business
                        contacts.
                    </li>


                    <li>
                        Reduces errors caused by manual record keeping.
                    </li>


                    <li>
                        Enhances productivity through digital
                        management tools.
                    </li>


                    <li>
                        Provides a reliable system for maintaining
                        important contact records.
                    </li>


                </ul>


            </section>









            <section className="about-section">


                <h2>
                    Who Can Use Contact Management System?
                </h2>


                <p>
                    Contact Management System is suitable for
                    businesses, organizations, professionals,
                    employees, and individuals who need an efficient
                    way to manage customer, client, employee, or
                    personal contact information.
                </p>


            </section>







        </div>

    );

}


export default About;