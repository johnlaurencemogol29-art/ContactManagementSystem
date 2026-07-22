import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import Sidebar from "../../components/layout/Sidebar";
import contactService from "../../services/contactService";
import categoryService from "../../services/categoryService";

import "../../assets/css/contacts.css";

function EditContact() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        first_name: "",
        last_name: "",
        email: "",
        phone: "",
        address: "",
        category_id: ""
    });

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    // ==========================================
    // LOAD DATA
    // ==========================================

    useEffect(() => {

        loadContact();
        loadCategories();

    }, [id]);

    // ==========================================
    // LOAD CONTACT
    // ==========================================

    async function loadContact() {

        try {

            const response = await contactService.getById(id);

            if (response.data.success) {

                const contact = response.data.data;

                setForm({
                    first_name: contact.first_name || "",
                    last_name: contact.last_name || "",
                    email: contact.email || "",
                    phone: contact.phone || "",
                    address: contact.address || "",
                    category_id: contact.category_id || ""
                });

            }

        } catch (error) {

            console.log(error);
            alert("Unable to load contact.");

        } finally {

            setLoading(false);

        }

    }

    // ==========================================
    // LOAD CATEGORIES
    // ==========================================

    async function loadCategories() {

        try {

            const response = await categoryService.getCategories();

            if (response.success) {

                setCategories(response.data);

            }

        } catch (error) {

            console.log(error);

        }

    }

    // ==========================================
    // HANDLE INPUT
    // ==========================================

    function handleChange(e) {

        const { name, value } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: value
        }));

    }

    // ==========================================
    // UPDATE CONTACT
    // ==========================================

    async function handleSubmit(e) {

        e.preventDefault();

        try {

            const response = await contactService.update(id, form);

            if (response.data.success) {

                alert("Contact updated successfully!");

                navigate("/contacts");

            } else {

                alert(response.data.message);

            }

        } catch (error) {

            console.log(error);

            alert("Update failed.");

        }

    }

    if (loading) {

        return (

            <div className="dashboard-layout">

                <Sidebar />

                <main className="dashboard-content">

                    <div className="form-card edit-contact-card">

                        <h2>Loading Contact...</h2>

                    </div>

                </main>

            </div>

        );

    }

    return (

        <div className="dashboard-layout">

            <Sidebar />

            <main className="dashboard-content">

                <div className="form-card edit-contact-card">

                    <h1>Edit Contact</h1>

                    <p>
                        Update the contact information below.
                    </p>

                    <form
                        className="contact-form edit-contact-form"
                        onSubmit={handleSubmit}
                    >

                        <div className="form-group">

                            <label>First Name</label>

                            <input
                                type="text"
                                name="first_name"
                                value={form.first_name}
                                onChange={handleChange}
                                placeholder="Enter first name"
                                required
                            />

                        </div>

                        <div className="form-group">

                            <label>Last Name</label>

                            <input
                                type="text"
                                name="last_name"
                                value={form.last_name}
                                onChange={handleChange}
                                placeholder="Enter last name"
                                required
                            />

                        </div>

                        <div className="form-group">

                            <label>Email Address</label>

                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                placeholder="Enter email address"
                                required
                            />

                        </div>

                        <div className="form-group">

                            <label>Phone Number</label>

                            <input
                                type="text"
                                name="phone"
                                value={form.phone}
                                onChange={handleChange}
                                placeholder="Enter phone number"
                            />

                        </div>

                        <div className="form-group full-width">

                            <label>Address</label>

                            <textarea
                                name="address"
                                rows="4"
                                value={form.address}
                                onChange={handleChange}
                                placeholder="Enter address"
                            />

                        </div>

                        <div className="form-group full-width">

                            <label>Category</label>

                            <select
                                name="category_id"
                                value={form.category_id}
                                onChange={handleChange}
                            >

                                <option value="">
                                    Select Category
                                </option>

                                {categories.map(category => (

                                    <option
                                        key={category.id}
                                        value={category.id}
                                    >
                                        {category.category_name}
                                    </option>

                                ))}

                            </select>

                        </div>

                        <div className="edit-contact-buttons">

                            <button
                                type="button"
                                className="cancel-btn"
                                onClick={() => navigate("/contacts")}
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="save-btn"
                            >
                                Update Contact
                            </button>

                        </div>

                    </form>

                </div>

            </main>

        </div>

    );

}

export default EditContact;