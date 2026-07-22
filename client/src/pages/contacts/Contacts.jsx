import { useState } from "react";
import { useNavigate } from "react-router-dom";

import useContacts from "../../hooks/useContacts";

import Sidebar from "../../components/layout/Sidebar";

import "../../assets/css/contacts.css";


function Contacts() {


    const navigate = useNavigate();


    const {
        contacts,
        loading,
        error
    } = useContacts();



    const [search, setSearch] = useState("");





    // ==========================
    // SEARCH FILTER
    // ==========================

    const filteredContacts = contacts.filter((contact) => {


        const fullname = contact.fullname
            ? contact.fullname.toLowerCase()
            : "";


        const email = contact.email
            ? contact.email.toLowerCase()
            : "";


        const phone = contact.phone
            ? contact.phone.toLowerCase()
            : "";



        const keyword = search.toLowerCase();



        return (

            fullname.includes(keyword) ||

            email.includes(keyword) ||

            phone.includes(keyword)

        );


    });








    // ==========================
    // DELETE CONTACT
    // ==========================

    const handleDelete = async (id) => {


        const confirmDelete = window.confirm(

            "Are you sure you want to delete this contact?"

        );



        if (!confirmDelete) {

            return;

        }






        try {


            const response = await fetch(

                `http://localhost/ContactManagementSystem/server/api/deleteContact.php?id=${id}`,

                {

                    method: "DELETE",

                    credentials: "include"

                }

            );





            const result = await response.json();





            if (result.success) {


                alert(

                    "Contact deleted successfully"

                );


                window.location.reload();


            }
            else {


                alert(

                    result.message

                );


            }



        }
        catch(error)
        {


            console.log(error);


            alert(

                "Failed to delete contact"

            );


        }


    };









    return (


        <div className="dashboard">



            <Sidebar />





            <div className="content">



                <div className="contacts-page">





                    <div className="contacts-header">



                        <h1>

                            Contact Management

                        </h1>




                        <button

                            className="add-contact-btn"

                            onClick={() => navigate("/contacts/add")}

                        >

                            + Add Contact

                        </button>




                    </div>









                    <div className="search-container">



                        <input

                            type="text"

                            placeholder="Search contacts..."

                            value={search}

                            onChange={(e)=>setSearch(e.target.value)}

                        />



                    </div>









                    {
                        loading &&

                        <h3>

                            Loading Contacts...

                        </h3>

                    }








                    {
                        error &&

                        <h3>

                            {error}

                        </h3>

                    }









                    {
                        !loading && !error && (



                            <table className="contacts-table">



                                <thead>


                                    <tr>


                                        <th>
                                            ID
                                        </th>


                                        <th>
                                            Name
                                        </th>


                                        <th>
                                            Email
                                        </th>


                                        <th>
                                            Phone
                                        </th>


                                        <th>
                                            Actions
                                        </th>


                                    </tr>


                                </thead>









                                <tbody>



                                    {
                                        filteredContacts.length === 0 ?



                                        (

                                            <tr>


                                                <td

                                                    colSpan="5"

                                                    className="no-data"

                                                >

                                                    No Contacts Found


                                                </td>


                                            </tr>


                                        )



                                        :



                                        filteredContacts.map((contact)=>(



                                            <tr key={contact.id}>



                                                <td>

                                                    {contact.id}

                                                </td>





                                                <td>

                                                    {contact.fullname}

                                                </td>





                                                <td>

                                                    {contact.email}

                                                </td>





                                                <td>

                                                    {contact.phone}

                                                </td>







                                                <td>




                                                    <button

                                                        className="view-btn"

                                                        onClick={()=>

                                                            navigate(

                                                                `/contacts/view/${contact.id}`

                                                            )

                                                        }

                                                    >

                                                        View

                                                    </button>









                                                    <button

                                                        className="edit-btn"

                                                        onClick={()=>

                                                            navigate(

                                                                `/contacts/edit/${contact.id}`

                                                            )

                                                        }

                                                    >

                                                        Edit

                                                    </button>









                                                    <button

                                                        className="delete-btn"

                                                        onClick={()=>

                                                            handleDelete(contact.id)

                                                        }

                                                    >

                                                        Delete

                                                    </button>





                                                </td>




                                            </tr>



                                        ))


                                    }



                                </tbody>



                            </table>



                        )

                    }





                </div>



            </div>



        </div>


    );


}



export default Contacts;