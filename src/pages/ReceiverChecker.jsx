import Layout from "../components/Layout";
import Navbar from "../components/Navbar";
import { FaSearch, FaUserCheck } from "react-icons/fa";

export default function ReceiverChecker() {
  const history = [
    {
      tracking: "TRL100001",
      sender: "Rahul Sharma",
      amount: "₹450",
      status: "Delivered",
      date: "10 Jul 2026",
    },
    {
      tracking: "TRL100005",
      sender: "Ankit",
      amount: "₹620",
      status: "Delivered",
      date: "18 Jul 2026",
    },
    {
      tracking: "TRL100008",
      sender: "Suresh",
      amount: "₹380",
      status: "Transit",
      date: "25 Jul 2026",
    },
  ];

  return (
    <Layout>
      <Navbar />

      <div className="p-6 bg-gray-100 min-h-screen">

        <div className="bg-white rounded-xl shadow p-6">

          <h1 className="text-3xl font-bold text-blue-700 mb-6">
            👤 Receiver Checker
          </h1>

          <div className="flex gap-4">

            <input
              type="text"
              placeholder="Search Receiver Name / Mobile"
              className="border p-3 rounded-lg flex-1"
            />

            <button className="bg-blue-600 text-white px-6 rounded-lg">
              <FaSearch />
            </button>

          </div>

        </div>

        <div className="grid grid-cols-4 gap-5 mt-6">

          <div className="bg-white rounded-xl shadow p-5">
            <FaUserCheck className="text-3xl text-blue-600 mb-2" />
            <p>Total Shipments</p>
            <h2 className="text-3xl font-bold">18</h2>
          </div>

          <div className="bg-white rounded-xl shadow p-5">
            <p>Total Amount</p>
            <h2 className="text-3xl font-bold text-green-600">₹8,950</h2>
          </div>

          <div className="bg-white rounded-xl shadow p-5">
            <p>Delivered</p>
            <h2 className="text-3xl font-bold text-blue-600">15</h2>
          </div>

          <div className="bg-white rounded-xl shadow p-5">
            <p>Pending</p>
            <h2 className="text-3xl font-bold text-red-600">3</h2>
          </div>

        </div>

        <div className="bg-white rounded-xl shadow mt-8">

          <div className="p-5 border-b">
            <h2 className="text-2xl font-bold">
              Previous Booking History
            </h2>
          </div>

          <table className="w-full">

            <thead className="bg-blue-600 text-white">

              <tr>
                <th className="p-3">Tracking</th>
                <th>Sender</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
              </tr>

            </thead>

            <tbody>

              {history.map((item, index) => (
                <tr key={index} className="border-b text-center hover:bg-gray-100">

                  <td className="p-3">{item.tracking}</td>
                  <td>{item.sender}</td>
                  <td>{item.amount}</td>
                  <td>{item.status}</td>
                  <td>{item.date}</td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>
    </Layout>
  );
}