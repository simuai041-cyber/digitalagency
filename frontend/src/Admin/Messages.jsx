import { useEffect, useState } from "react";
import $ from "jquery";

import DataTable from "datatables.net-bs5";
import "datatables.net-bs5/css/dataTables.bootstrap5.min.css";

export default function Messages() {

    const [items, setitems] = useState([]);

    // Fetch feedback
    useEffect(() => {

        fetch("http://localhost:5000/api/viewfeedback")
            .then(res => res.json())
            .then(result => setitems(result))
            .catch(err => console.log(err));

    }, []);

    // Initialize DataTable
  useEffect(() => {

    if (items.length > 0) {
        const table = new DataTable("#feedbacktable",{
            destroy: true,
            pageLength: 10,
            responsive: true
        });

        return () => {
            table.destroy();
        };

    }

}, [items]);

    return (
        <>
            <div>
                <h4>Welcome Back</h4>
            </div>

            <div className="messages-container">

                <h4>Contact Messages</h4>
                <p>Manage and view messages received from users.</p>

                <div className="table-responsive">

                    <table
                        id="feedbacktable"
                        className="messages-table table table-bordered"
                    >

                        <thead>
                            <tr>
                                <th>Sr No</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Subject</th>
                                <th>Message</th>
                                <th>Date</th>
                            </tr>
                        </thead>

                        <tbody>
                            {items.map((item, i) => (
                                <tr key={item._id}>
                                    <td>{i + 1}</td>
                                    <td>{item.name}</td>
                                    <td>{item.email}</td>
                                    <td>{item.subject}</td>
                                    <td>{item.message}</td>
                                    <td>{item.createdAt}</td>
                                </tr>
                            ))}
                        </tbody>

                    </table>

                </div>
            </div>
        </>
    );
}
