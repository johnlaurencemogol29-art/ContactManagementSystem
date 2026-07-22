import api from "./api";

const authService = {

    // Login
    login(credentials) {
        return api.post("login.php", credentials);
    },

    // Register
    register(user) {
        return api.post("register.php", user);
    },

    // Logout
    logout() {
        return api.post("logout.php");
    },

    // Check Session
    checkSession() {
        return api.get("checkSession.php");
    },

    // Check if username exists
    checkUsername(username) {
        return api.post("checkUsername.php", {
            username: username
        });
    },

    // Verify fullname and email
    verifyUser(data) {
        return api.post("verifyUser.php", data);
    },

    // Reset password
    resetPassword(data) {
        return api.post("resetPassword.php", data);
    }

};

export default authService;