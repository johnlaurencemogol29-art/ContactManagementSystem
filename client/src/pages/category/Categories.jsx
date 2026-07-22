// Categories.jsx

// Replace your existing file with this version.



import { useState, useEffect } from "react";

import { Search, Plus, Pencil, Trash2 } from "lucide-react";

import Sidebar from "../../components/layout/Sidebar";

import categoryService from "../../services/categoryService";

import "../../assets/css/categories.css";



function Categories() {

    const [categories, setCategories] = useState([]);

    const [search, setSearch] = useState("");



    const [showModal, setShowModal] = useState(false);

    const [isEditing, setIsEditing] = useState(false);

    const [editingId, setEditingId] = useState(null);



    const [categoryName, setCategoryName] = useState("");

    const [description, setDescription] = useState("");



    useEffect(() => {

        loadCategories();

    }, []);



    async function loadCategories() {

        try {

            const response = await categoryService.getCategories();

            if (response.success) {

                setCategories(response.data);

            } else {

                alert(response.message);

            }

        } catch (err) {

            console.error(err);

        }

    }



    function resetForm() {

        setShowModal(false);

        setIsEditing(false);

        setEditingId(null);

        setCategoryName("");

        setDescription("");

    }

    function handleEdit(category) {

    resetForm();

    setTimeout(() => {

        setEditingId(category.id);

        setCategoryName(category.category_name);

        setDescription(category.description || "");

        setIsEditing(true);

        setShowModal(true);

    }, 0);

}


    async function handleSave() {

        if (!categoryName.trim()) {

            alert("Category name is required.");

            return;

        }



        let response;



        if (isEditing) {

            response = await categoryService.updateCategory({

                id: editingId,

                category_name: categoryName,

                description

            });

        } else {

            response = await categoryService.addCategory({

                category_name: categoryName,

                description

            });

        }



        if (response.success) {

            await loadCategories();

            resetForm();

        } else {

            alert(response.message);

        }

    }



    async function handleDelete(id) {

        if (!window.confirm("Delete this category?")) return;



        const response = await categoryService.deleteCategory(id);



        if (response.success) {

            loadCategories();

        } else {

            alert(response.message);

        }

    }



    const filteredCategories = categories.filter(c =>

        c.category_name?.toLowerCase().includes(search.toLowerCase())

    );



    return (

        <div className="dashboard">

            <Sidebar />



            <main className="content">

                <div className="categories-page">



                    <div className="categories-header">

                        <div>

                            <h1>Categories</h1>

                            <p>Manage contact categories.</p>

                        </div>



                        <button
                            className="add-btn"
                            onClick={() => {
                                resetForm();

                                setTimeout(() => {
                                    setShowModal(true);
                                }, 0);
                            }}
                        >
                            <Plus size={18} />
                            Add Category
                        </button>
                    </div>



                    <div className="categories-search">

                        <div className="search-box">

                            <Search size={18} />

                            <input

                                value={search}

                                onChange={(e) => setSearch(e.target.value)}

                                placeholder="Search category..."

                            />

                        </div>

                    </div>



                    <table className="categories-table">

                        <thead>

                            <tr>

                                <th>ID</th>

                                <th>Category Name</th>

                                <th>Description</th>

                                <th>Actions</th>

                            </tr>

                        </thead>

                        <tbody>

                            {filteredCategories.length === 0 ? (

                                <tr>

                                    <td colSpan="4" className="no-data">No Categories Found</td>

                                </tr>

                            ) : (

                                filteredCategories.map(category => (

                                    <tr key={category.id}>

                                        <td>{category.id}</td>

                                        <td>{category.category_name}</td>

                                        <td>{category.description}</td>

                                        <td>

                                            <button className="edit-btn" onClick={() => handleEdit(category)}>

                                                <Pencil size={16} /> Edit

                                            </button>



                                            <button className="delete-btn" onClick={() => handleDelete(category.id)}>

                                                <Trash2 size={16} /> Delete

                                            </button>

                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>



                </div>

            </main>



            {showModal && (

                <div className="modal-overlay">

                    <div className="modal">

                        <h2>{isEditing ? "Edit Category" : "Add Category"}</h2>



                        <input

                            value={categoryName}

                            onChange={(e) => setCategoryName(e.target.value)}

                            placeholder="Category Name"

                        />



                        <textarea

                            value={description}

                            onChange={(e) => setDescription(e.target.value)}

                            placeholder="Description"

                        />



                        <div className="modal-buttons">

                            <button onClick={resetForm}>Cancel</button>

                            <button onClick={handleSave}>

                                {isEditing ? "Update" : "Save"}

                            </button>

                        </div>

                    </div>

                </div>

            )}

        </div>

    );

}



export default Categories;