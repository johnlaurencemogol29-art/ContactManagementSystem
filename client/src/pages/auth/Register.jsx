import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import {
    User,
    Mail,
    Lock,
    Eye,
    EyeOff
} from "lucide-react";

import "../../assets/css/global.css";
import "../../assets/css/register.css";

import authService from "../../services/authService";


function Register() {

    const navigate = useNavigate();


    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);


    const [fullname, setFullname] = useState("");
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");


    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");




    const handleRegister = async (e) => {

        e.preventDefault();

        setError("");



        if (
            fullname.trim() === "" ||
            username.trim() === "" ||
            email.trim() === "" ||
            password.trim() === "" ||
            confirmPassword.trim() === ""
        ) {

            setError("Please fill in all fields.");
            return;

        }




        if (password !== confirmPassword) {

            setError("Passwords do not match.");
            return;

        }




        try {


            setLoading(true);



            const response = await authService.register({

                fullname,
                username,
                email,
                password

            });



            const result = response.data;



            if (result.success) {


                alert("Registration Successful! Please login.");



                // clear form

                setFullname("");
                setUsername("");
                setEmail("");
                setPassword("");
                setConfirmPassword("");



                // Redirect to Login Page

                navigate("/login");



            } else {


                setError(
                    result.message || "Registration failed."
                );


            }




        } catch (err) {


            setError(

                err.response?.data?.message ||
                "Unable to connect to server."

            );



        } finally {


            setLoading(false);


        }


    };






    return (

        <div className="register-container">


            <div className="register-card">



                <div className="register-header">


                    <div className="register-logo">

                        CMS

                    </div>



                    <h1>
                        Create Account
                    </h1>



                    <p>
                        Register to use Contact Management System
                    </p>


                </div>







                <form onSubmit={handleRegister}>


                    <div className="form-group">

                        <label>
                            Full Name
                        </label>


                        <div className="input-group">


                            <User className="input-icon" />


                            <input

                                type="text"

                                name="fullname"

                                placeholder="Enter full name"

                                style={{ paddingLeft:"15%" }}

                                value={fullname}

                                onChange={(e)=>
                                    setFullname(e.target.value)
                                }

                            />


                        </div>


                    </div>









                    <div className="form-group">


                        <label>
                            Username
                        </label>


                        <div className="input-group">


                            <User className="input-icon" />


                            <input

                                type="text"

                                name="username"

                                placeholder="Enter username"

                                style={{ paddingLeft:"15%" }}

                                value={username}

                                onChange={(e)=>
                                    setUsername(e.target.value)
                                }

                            />


                        </div>


                    </div>









                    <div className="form-group">


                        <label>
                            Email
                        </label>


                        <div className="input-group">


                            <Mail className="input-icon" />


                            <input

                                type="email"

                                name="email"

                                placeholder="Enter email"

                                style={{ paddingLeft:"15%" }}

                                value={email}

                                onChange={(e)=>
                                    setEmail(e.target.value)
                                }

                            />


                        </div>


                    </div>









                    <div className="form-group">


                        <label>
                            Password
                        </label>


                        <div className="input-group">


                            <Lock className="input-icon" />


                            <input

                                type={
                                    showPassword
                                    ? "text"
                                    : "password"
                                }

                                name="password"

                                placeholder="Enter password"

                                style={{ paddingLeft:"15%" }}

                                value={password}

                                onChange={(e)=>
                                    setPassword(e.target.value)
                                }

                            />




                            <button

                                type="button"

                                className="password-toggle"

                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }

                            >

                                {
                                    showPassword
                                    ?
                                    <EyeOff size={18}/>
                                    :
                                    <Eye size={18}/>
                                }


                            </button>


                        </div>


                    </div>









                    <div className="form-group">


                        <label>
                            Confirm Password
                        </label>


                        <div className="input-group">


                            <Lock className="input-icon" />


                            <input

                                type={
                                    showConfirmPassword
                                    ? "text"
                                    : "password"
                                }

                                name="confirmPassword"

                                placeholder="Confirm password"

                                style={{ paddingLeft:"15%" }}

                                value={confirmPassword}

                                onChange={(e)=>
                                    setConfirmPassword(e.target.value)
                                }

                            />




                            <button

                                type="button"

                                className="password-toggle"

                                onClick={() =>
                                    setShowConfirmPassword(!showConfirmPassword)
                                }

                            >

                                {
                                    showConfirmPassword
                                    ?
                                    <EyeOff size={18}/>
                                    :
                                    <Eye size={18}/>
                                }


                            </button>


                        </div>


                    </div>









                    {
                        error && (

                            <div className="register-error">

                                {error}

                            </div>

                        )
                    }









                    <button

                        type="submit"

                        className="register-button"

                        disabled={loading}

                    >

                        {
                            loading
                            ?
                            "Registering..."
                            :
                            "Register"
                        }


                    </button>









                    <div className="login-link">


                        Already have an account?


                        <Link to="/login">

                            Login

                        </Link>


                    </div>





                </form>



            </div>



        </div>

    );

}


export default Register;