import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../services/api";
import "../../assets/css/login.css";

function ForgotPassword() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
        newPassword: ""
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

        // Clear previous message when user edits
        setMessage("");

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!form.email.trim() || !form.newPassword.trim()) {

            setSuccess(false);
            setMessage("Please fill in all fields.");
            return;

        }

        setLoading(true);

        try {

            const response = await api.post("forgotPassword.php", {
                email: form.email,
                newPassword: form.newPassword
            });

            if (response.data.success) {

                setSuccess(true);
                setMessage(response.data.message);

                setTimeout(() => {
                    navigate("/", { replace: true });
                }, 1500);

            } else {

                setSuccess(false);
                setMessage(response.data.message);

            }

        } catch (error) {

            console.error(error);

            setSuccess(false);

            if (error.response) {

                setMessage(error.response.data.message || "Server error.");

            } else {

                setMessage("Unable to connect to server.");

            }

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="login-container">

            <div className="login-card">

                <div className="login-header">

                    <div className="login-logo">
                        CMS
                    </div>

                    <h1>Forgot Password</h1>

                    <p>
                        Enter your email and your new password.
                    </p>

                </div>

                <form onSubmit={handleSubmit}>

                    <div className="form-group">

                        <label>Email</label>

                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={form.email}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <div className="form-group">

                        <label>New Password</label>

                        <input
                            type="password"
                            name="newPassword"
                            placeholder="Enter your new password"
                            value={form.newPassword}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    {message && (
                        <div
                            className="login-error"
                            style={{
                                background: success ? "#e8f5e9" : "#ffe5e5",
                                color: success ? "#2e7d32" : "#c62828",
                                border: success
                                    ? "1px solid #81c784"
                                    : "1px solid #ef9a9a"
                            }}
                        >
                            {message}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="login-button"
                        disabled={loading}
                    >
                        {loading ? "Updating..." : "Reset Password"}
                    </button>

                    <div className="register-link">

                        <Link to="/">
                            Back to Login
                        </Link>

                    </div>

                </form>

            </div>

        </div>

    );

}

export default ForgotPassword;