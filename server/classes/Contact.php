import Sidebar from "../components/Sidebar";

function Contacts() {
    return (
        <div className="app-layout">
            <Sidebar />

            <main className="content">
                <h1>Contacts</h1>

                {/* Your contacts table goes here */}
            </main>
        </div>
    );
}

export default Contacts;