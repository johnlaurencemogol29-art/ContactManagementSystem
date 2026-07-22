import api from "./api";


const dashboardService = {


    // ==========================================
    // GET DASHBOARD STATISTICS
    // ==========================================

    async getStatistics() {

        try {


            const response = await api.get(
                "/getDashboard.php"
            );


            return response;


        } catch (error) {


            console.error(
                "Dashboard Service Error:",
                error
            );


            throw error;


        }

    }


};


export default dashboardService;