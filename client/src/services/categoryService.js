const API_URL =
    "http://localhost/ContactManagementSystem/server/api";

const categoryService = {

    // ==========================
    // GET ALL CATEGORIES
    // ==========================

    async getCategories() {

        const response = await fetch(
            `${API_URL}/getCategories.php`,
            {
                method: "GET",
                credentials: "include"
            }
        );

        return await response.json();

    },

    // ==========================
    // ADD CATEGORY
    // ==========================

    async addCategory(category) {

        const response = await fetch(
            `${API_URL}/addCategory.php`,
            {
                method: "POST",

                credentials: "include",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    category_name:
                        category.category_name,

                    description:
                        category.description

                })

            }
        );

        return await response.json();

    },

    // ==========================
    // UPDATE CATEGORY
    // ==========================

    async updateCategory(category) {

        const response = await fetch(
            `${API_URL}/updateCategory.php`,
            {
                method: "PUT",

                credentials: "include",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    id:
                        category.id,

                    category_name:
                        category.category_name,

                    description:
                        category.description

                })

            }
        );

        return await response.json();

    },

    // ==========================
    // DELETE CATEGORY
    // ==========================

    async deleteCategory(id) {

        const response = await fetch(
            `${API_URL}/deleteCategory.php`,
            {
                method: "DELETE",

                credentials: "include",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    id: id

                })

            }
        );

        return await response.json();

    }

};

export default categoryService;