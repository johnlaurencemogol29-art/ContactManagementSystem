import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import contactService from "../../services/contactService";
import categoryService from "../../services/categoryService";

import Sidebar from "../../components/layout/Sidebar";

import "../../assets/css/contacts.css";


function AddContact() {

    const navigate = useNavigate();


    const [form, setForm] = useState({

        fullname: "",
        email: "",
        phone: "",
        address: "",
        category_id: ""

    });


    const [categories, setCategories] = useState([]);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");



    // ==========================
    // LOAD CATEGORIES
    // ==========================

    useEffect(() => {


        async function loadCategories() {


            try {


                const response = await categoryService.getCategories();


                console.log(
                    "Category Response:",
                    response
                );


                if (response.success) {


                    setCategories(response.data);


                }


            } catch (error) {


                console.log(
                    "Category Load Error:",
                    error
                );


            }


        }


        loadCategories();


    }, []);




    // ==========================
    // HANDLE INPUT
    // ==========================

    function handleChange(e) {


        const { name, value } = e.target;



        // PHONE VALIDATION
        if (name === "phone") {


            if (/^\d*$/.test(value)) {


                setForm({

                    ...form,

                    [name]: value

                });


            }


            return;


        }




        setForm({

            ...form,

            [name]: value

        });


    }




    // ==========================
    // SAVE CONTACT
    // ==========================

    async function handleSubmit(e) {


        e.preventDefault();



        // PHONE CHECK

        if (form.phone.length !== 11) {


            setError(
                "Phone number must be exactly 11 digits."
            );


            return;


        }



        setLoading(true);

        setError("");



        try {



            const names = form.fullname
                .trim()
                .split(" ");



            const first_name = names.shift();



            const last_name =
                names.join(" ") || "N/A";




            const contactData = {


                first_name,


                last_name,


                email:
                    form.email.trim(),


                phone:
                    form.phone.trim(),


                address:
                    form.address.trim(),


                category_id:
                    Number(form.category_id)


            };




            console.log(
                "Sending Contact Data:",
                contactData
            );




            const response =
                await contactService.addContact(contactData);





            console.log(
                "Add Contact Response:",
                response.data
            );





            if (response.data.success) {


                alert(
                    "Contact added successfully!"
                );


                navigate("/contacts");



            } else {


                setError(
                    response.data.message
                );


            }




        } catch (error) {


            console.log(
                "Add Contact Error:",
                error.response?.data ||
                error.message
            );



            setError(

                error.response?.data?.message ||
                "Unable to connect to server."

            );



        }
        finally {


            setLoading(false);


        }


    }





    return (

        <div className="dashboard">


            <Sidebar />



            <div className="content">


                <div className="form-card">


                    <h1>Add Contact</h1>


                    <p>
                        Create a new contact for your address book.
                    </p>



                    <form
                        className="contact-form"
                        onSubmit={handleSubmit}
                    >



                        <div className="form-group">

                            <label>
                                Full Name
                            </label>


                            <input

                                type="text"

                                name="fullname"

                                value={form.fullname}

                                onChange={handleChange}

                                placeholder="Enter full name"

                                required

                            />

                        </div>





                        <div className="form-group">


                            <label>
                                Email
                            </label>


                            <input

                                type="email"

                                name="email"

                                value={form.email}

                                onChange={handleChange}

                                placeholder="Enter email"

                            />


                        </div>





                        <div className="form-group">


                            <label>
                                Phone Number
                            </label>


                            <input

                                type="text"

                                name="phone"

                                value={form.phone}

                                onChange={handleChange}

                                placeholder="Enter phone number"

                                maxLength="11"

                                required

                            />


                        </div>





                        <div className="form-group">


                            <label>
                                Address
                            </label>


                            <input

                                type="text"

                                name="address"

                                value={form.address}

                                onChange={handleChange}

                                placeholder="Enter address"

                            />


                        </div>





                        <div className="form-group">


                            <label>
                                Category
                            </label>



                            <select

                                name="category_id"

                                value={form.category_id}

                                onChange={handleChange}

                                required

                            >


                                <option value="">

                                    Select Category

                                </option>



                                {categories.map((category)=>(


                                    <option

                                        key={category.id}

                                        value={category.id}

                                    >

                                        {category.category_name}

                                    </option>


                                ))}



                            </select>



                        </div>




                        {error && (

                            <div className="form-error">

                                {error}

                            </div>

                        )}




                        <div className="form-buttons">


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

                                disabled={loading}

                            >

                                {loading
                                    ? "Saving..."
                                    : "Save Contact"
                                }


                            </button>



                        </div>



                    </form>



                </div>



            </div>



        </div>

    );


}


export default AddContact;