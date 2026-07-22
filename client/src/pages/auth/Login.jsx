import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    Eye,
    EyeOff,
    Lock,
    User,
    Home
} from "lucide-react";


import "../../assets/css/global.css";
import "../../assets/css/login.css";

import authService from "../../services/authService";



function Login() {


    const navigate = useNavigate();


    const [showPassword, setShowPassword] = useState(false);

    const [username, setUsername] = useState("");

    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");





    const handleLogin = async (e) => {

        e.preventDefault();

        setError("");


        if (
            username.trim() === "" ||
            password.trim() === ""
        ) {

            setError(
                "Please enter your username and password."
            );

            return;

        }



        try {

            setLoading(true);


            const response = await authService.login({

                username,

                password

            });



            if (response.data.success) {


                localStorage.setItem(

                    "user",

                    JSON.stringify(response.data.data)

                );


                navigate("/dashboard");


            } else {


                setError(
                    response.data.message
                );


            }




        } catch (err) {


            if (err.response) {


                setError(
                    err.response.data.message
                );


            } else {


                setError(
                    "Unable to connect to the server."
                );


            }


        } finally {


            setLoading(false);


        }


    };









    const handleForgotPassword = async () => {


        setError("");



        if (!username.trim()) {


            setError(
                "Please enter your username first."
            );


            return;


        }




        try {


            const response =
                await authService.checkUsername(username);




            if (response.data.success === true) {


                navigate("/forgot-password", {

                    state: {

                        username: username

                    }

                });



            } else {


                setError(

                    response.data.message ||
                    "Username not found."

                );


            }





        } catch (err) {


            console.error(err);



            if (err.response) {


                setError(

                    err.response.data.message ||
                    "Server error."

                );


            } else {


                setError(
                    "Unable to connect to the server."
                );


            }


        }


    };










    return (

        <div className="login-container">


            <div className="login-card">



                {/* HOME BUTTON */}

                <Link

                    to="/"

                    className="home-button"

                >

                    <Home size={20}/>

                </Link>






                <div className="login-header">


                    <div className="login-logo">

                        CMS

                    </div>





                    <h1>

                        Contact Management System

                    </h1>





                    <p>

                        Sign in to access your account

                    </p>



                </div>









                <form onSubmit={handleLogin}>


                    <div className="form-group">


                        <label>

                            Username

                        </label>




                        <div className="input-group">


                            <User

                                size={18}

                                className="input-icon"

                            />



                            <input

                                type="text"

                                name="username"

                                placeholder="Enter username"

                                autoComplete="username"

                                style={{
                                    paddingLeft:"10%"
                                }}

                                value={username}

                                onChange={(e)=>

                                    setUsername(

                                        e.target.value

                                    )

                                }

                            />



                        </div>


                    </div>







                    <div className="form-group">


                        <label>

                            Password

                        </label>




                        <div className="input-group">


                            <Lock

                                size={18}

                                className="input-icon"

                            />



                            <input


                                type={

                                    showPassword

                                    ?

                                    "text"

                                    :

                                    "password"

                                }


                                name="password"


                                placeholder="Enter password"


                                autoComplete="current-password"



                                style={{

                                    paddingLeft:"10%"

                                }}



                                value={password}



                                onChange={(e)=>


                                    setPassword(

                                        e.target.value

                                    )

                                }


                            />







                            <button

                                type="button"

                                className="password-toggle"


                                onClick={() =>

                                    setShowPassword(

                                        !showPassword

                                    )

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









                    <div className="login-options">


                        <label>


                            <input

                                type="checkbox"

                            />


                            Remember me


                        </label>







                        <button


                            type="button"


                            onClick={handleForgotPassword}



                            style={{


                                border:"none",

                                background:"none",

                                color:"#2563eb",

                                cursor:"pointer",

                                fontSize:"14px"


                            }}



                        >

                            Forgot Password?

                        </button>



                    </div>









                    {

                        error &&


                        <div className="login-error">

                            {error}

                        </div>


                    }









                    <button


                        type="submit"


                        className="login-button"


                        disabled={loading}


                    >


                        {

                            loading

                            ?

                            "Signing In..."

                            :

                            "Sign In"


                        }


                    </button>









                    <div className="register-link">


                        <span>

                            Don't have an account?

                        </span>





                        <Link to="/register">

                            Register

                        </Link>



                    </div>





                </form>







            </div>


        </div>


    );


}



export default Login;