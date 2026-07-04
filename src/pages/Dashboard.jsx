import Layout from "../components/Layout";
import Navbar from "../components/Navbar";
import {
  FaBoxOpen,
  FaTruck,
  FaCheckCircle,
  FaRupeeSign,
} from "react-icons/fa";

export default function Dashboard() {
  const bookings = [
    {
      id: "TRL100001",
      sender: "Rahul Sharma",
      receiver: "Amit Kumar",
      status: "Delivered",
      amount: "₹450",
    },
    {
      id: "TRL100002",
      sender: "Vicky",
      receiver: "Rohit",
      status: "In Transit",
      amount: "₹320",
    },
    {
      id: "TRL100003",
      sender: "Suresh",
      receiver: "Neha",
      status: "Booked",
      amount: "₹280",
    },
    {
      id: "TRL100004",
      sender: "Ankit",
      receiver: "Pooja",
      status: "Pending",
      amount: "₹500",
    },
  ];

  const statusColor = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-700";
      case "In Transit":
        return "bg-yellow-100 text-yellow-700";
      case "Booked":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-red-100 text-red-700";
    }
  };

  return (
    <Layout>
      <Navbar />

      <div className="p-6 bg-gray-100 min-h-screen">

        {/* Dashboard Heading */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-gray-500">
            Welcome to Trail Courier Management System
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl">
            <FaBoxOpen className="text-4xl text-blue-600 mb-3" />
            <h3 className="text-gray-500">Total Bookings</h3>
            <h1 className="text-3xl font-bold">245</h1>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl">
            <FaTruck className="text-4xl text-yellow-500 mb-3" />
            <h3 className="text-gray-500">In Transit</h3>
            <h1 className="text-3xl font-bold">31</h1>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl">
            <FaCheckCircle className="text-4xl text-green-600 mb-3" />
            <h3 className="text-gray-500">Delivered</h3>
            <h1 className="text-3xl font-bold">198</h1>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl">
            <FaRupeeSign className="text-4xl text-purple-600 mb-3" />
            <h3 className="text-gray-500">Revenue</h3>
            <h1 className="text-3xl font-bold">₹1,25,400</h1>
          </div>

        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-8">

          <button className="bg-blue-600 text-white rounded-xl p-5 hover:scale-105 transition">
            ➕
            <p className="mt-2">New Booking</p>
          </button>

          <button className="bg-green-600 text-white rounded-xl p-5 hover:scale-105 transition">
            📋
            <p className="mt-2">Booking List</p>
          </button>

          <button className="bg-orange-500 text-white rounded-xl p-5 hover:scale-105 transition">
            🔍
            <p className="mt-2">Track Parcel</p>
          </button>

          <button className="bg-purple-600 text-white rounded-xl p-5 hover:scale-105 transition">
            📈
            <p className="mt-2">Reports</p>
          </button>

        </div>

        {/* Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">

          <div className="bg-white rounded-xl shadow p-6">

            <h2 className="text-xl font-bold mb-4">
              Today's Summary
            </h2>

            <div className="space-y-3">

              <div className="flex justify-between">
                <span>Today's Booking</span>
                <span className="font-bold">18</span>
              </div>

              <div className="flex justify-between">
                <span>Delivered</span>
                <span className="font-bold text-green-600">12</span>
              </div>

              <div className="flex justify-between">
                <span>Pending</span>
                <span className="font-bold text-red-600">6</span>
              </div>

              <div className="flex justify-between">
                <span>Revenue</span>
                <span className="font-bold text-blue-600">₹12,500</span>
              </div>

            </div>

          </div>

          <div className="bg-white rounded-xl shadow p-6">

            <h2 className="text-xl font-bold mb-4">
              Recent Activity
            </h2>

            <ul className="space-y-3 text-gray-600">
              <li>✅ Parcel Delivered</li>
              <li>📦 New Booking Created</li>
              <li>🚚 Parcel In Transit</li>
              <li>💰 Payment Received</li>
            </ul>

          </div>

        </div>

        {/* Recent Bookings */}
        <div className="bg-white rounded-xl shadow mt-8">

          <div className="p-5 border-b flex justify-between">
            <h2 className="text-2xl font-bold">
              Recent Bookings
            </h2>

            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
              View All
            </button>

          </div>

          <table className="w-full">

            <thead className="bg-blue-600 text-white">

              <tr>
                <th className="p-3">Tracking ID</th>
                <th>Sender</th>
                <th>Receiver</th>
                <th>Status</th>
                <th>Amount</th>
              </tr>

            </thead>

            <tbody>

              {bookings.map((item) => (

                <tr
                  key={item.id}
                  className="border-b hover:bg-gray-100 text-center"
                >

                  <td className="p-3">{item.id}</td>

                  <td>{item.sender}</td>

                  <td>{item.receiver}</td>

                  <td>
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${statusColor(item.status)}`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td>{item.amount}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>
    </Layout>
  );
}