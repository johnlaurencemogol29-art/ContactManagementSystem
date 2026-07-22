import api from "./api";

const contactService = {

    // ==========================
    // GET ALL CONTACTS
    // ==========================
    getContacts() {
        return api.get("getContacts.php");
    },

    // ==========================
    // GET CONTACT BY ID
    // ==========================
    getById(id) {
        return api.get(`getContact.php?id=${id}`);
    },

    // ==========================
    // ADD CONTACT
    // ==========================
    addContact(contact) {
        return api.post("addContact.php", contact);
    },

    // ==========================
    // UPDATE CONTACT
    // ==========================
    update(id, contact) {

        return api.put("updateContact.php", {

            id,

            first_name: contact.first_name,

            last_name: contact.last_name,

            email: contact.email,

            phone: contact.phone,

            address: contact.address,

            category_id: contact.category_id

        });

    },

    // ==========================
    // DELETE CONTACT
    // ==========================
    delete(id) {
        return api.delete(`deleteContact.php?id=${id}`);
    }

};

export default contactService;