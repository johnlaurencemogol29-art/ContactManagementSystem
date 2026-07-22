import { useEffect, useState } from "react";

import contactService from "../services/contactService";


function useContacts()
{

    const [contacts, setContacts] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");





    // ==========================
    // LOAD CONTACTS
    // ==========================

    const loadContacts = async () =>
    {

        try
        {

            setLoading(true);

            setError("");



            const response = await contactService.getContacts();



            console.log(
                "Contacts API Response:",
                response.data
            );




            if(response.data.success)
            {

                setContacts(

                    response.data.data || []

                );


            }
            else
            {

                setError(

                    response.data.message ||
                    "Failed to load contacts."

                );


            }



        }
        catch(error)
        {

            console.log(
                "Load Contacts Error:",
                error
            );


            setError(
                "Unable to load contacts."
            );


        }
        finally
        {

            setLoading(false);

        }


    };








    // ==========================
    // FETCH WHEN PAGE LOADS
    // ==========================

    useEffect(() =>
    {

        loadContacts();


    }, []);








    return {

        contacts,

        loading,

        error,

        loadContacts

    };


}


export default useContacts;