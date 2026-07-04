import Layout from "../components/Layout";
import Navbar from "../components/Navbar";
import { FaEdit, FaTrash, FaPrint, FaEye } from "react-icons/fa";

export default function BookingList() {
  const bookings = [
    {
      id: "TRL100001",
      sender: "Rahul",
      receiver: "Amit",
      mobile: "9876543210",
      amount: "₹450",
      status: "Delivered",
    },
    {
      id: "TRL100002",
      sender: "Vicky",
      receiver: "Rohit",
      mobile: "9123456789",
      amount: "₹320",
      status: "Transit",
    },
    {
      id: "TRL100003",
      sender: "Ankit",
      receiver: "Neha",
      mobile: "9988776655",
      amount: "₹280",
      status: "Booked",
    },
  ];

  return (
    <Layout>
      <Navbar />

      <div className="p-6 bg-gray-100 min-h-screen">

        <div className="bg-white rounded-xl shadow p-6">

          <div className="flex justify-between items-center mb-5">

            <h1 className="text-3xl font-bold text-blue-700">
              📋 Booking List
            </h1>

            <input
              type="text"
              placeholder="Search Booking..."
              className="border p-3 rounded-lg w-80"
            />

          </div>

          <table className="w-full">

            <thead className="bg-blue-600 text-white">

              <tr>
                <th className="p-3">Tracking</th>
                <th>Sender</th>
                <th>Receiver</th>
                <th>Mobile</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Action</th>
              </tr>

            </thead>

            <tbody>

              {bookings.map((item) => (

                <tr
                  key={item.id}
                  className="text-center border-b hover:bg-gray-100"
                >

                  <td className="p-3">{item.id}</td>

                  <td>{item.sender}</td>

                  <td>{item.receiver}</td>

                  <td>{item.mobile}</td>

                  <td>{item.amount}</td>

                  <td>{item.status}</td>

                  <td>

                    <div className="flex justify-center gap-3">

                      <button className="text-blue-600">
                        <FaEye />
                      </button>

                      <button className="text-green-600">
                        <FaEdit />
                      </button>

                      <button className="text-red-600">
                        <FaTrash />
                      </button>

                      <button className="text-purple-600">
                        <FaPrint />
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </Layout>
  );
}