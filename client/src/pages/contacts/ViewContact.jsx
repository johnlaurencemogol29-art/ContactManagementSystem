import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import Sidebar from "../../components/layout/Sidebar";
import api from "../../services/api";


function ViewContact()
{

    const {id} = useParams();

    const navigate = useNavigate();


    const [contact,setContact] = useState(null);



    useEffect(()=>{


        api.get(`getContact.php?id=${id}`)

        .then(response=>{

            const data = response.data;


            if(data.success)
            {
                setContact(data.data);
            }

        })

        .catch(error=>{

            console.error(error);

        });


    },[id]);




    return(

        <div className="dashboard">

            <Sidebar/>


            <div className="content">


            {
                contact &&

                <div className="form-card">

                    <h1>
                        Contact Details
                    </h1>


                    <p>
                    Name: {contact.fullname}
                    </p>


                    <p>
                    Email: {contact.email}
                    </p>


                    <p>
                    Phone: {contact.phone}
                    </p>


                    <p>
                    Address: {contact.address}
                    </p>


                    <button
                    onClick={()=>navigate("/contacts")}
                    >
                        Back
                    </button>


                </div>

            }



            </div>


        </div>

    );

}


export default ViewContact;