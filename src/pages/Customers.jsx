import Layout from "../components/Layout";
import Navbar from "../components/Navbar";
import { FaUserPlus, FaSearch, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

export default function Customers() {

  const customers = [
    {
      id: 1,
      name: "Rahul Sharma",
      mobile: "9876543210",
      city: "Jaipur",
      shipment: 18,
      amount: "₹8,950",
    },
    {
      id: 2,
      name: "Vicky",
      mobile: "9123456789",
      city: "Delhi",
      shipment: 9,
      amount: "₹3,280",
    },
    {
      id: 3,
      name: "Amit Kumar",
      mobile: "9988776655",
      city: "Lucknow",
      shipment: 12,
      amount: "₹6,100",
    },
  ];

  return (
    <Layout>
      <Navbar />

      <div className="p-6 bg-gray-100 min-h-screen">

        <div className="bg-white p-6 rounded-xl shadow">

          <div className="flex justify-between mb-6">

            <h1 className="text-3xl font-bold text-blue-700">
              👥 Customers
            </h1>

            <button className="bg-blue-600 text-white px-5 py-3 rounded-lg flex items-center gap-2">
              <FaUserPlus />
              Add Customer
            </button>

          </div>

          <div className="flex gap-4 mb-6">

            <input
              type="text"
              placeholder="Search Customer..."
              className="border rounded-lg p-3 flex-1"
            />

            <button className="bg-green-600 text-white px-6 rounded-lg">
              <FaSearch />
            </button>

          </div>

          <table className="w-full">

            <thead className="bg-blue-600 text-white">

              <tr>
                <th className="p-3">Name</th>
                <th>Mobile</th>
                <th>City</th>
                <th>Total Shipment</th>
                <th>Total Amount</th>
              </tr>

            </thead>

            <tbody>

              {customers.map((item) => (

                <tr
                  key={item.id}
                  className="text-center border-b hover:bg-gray-100"
                >

                  <td className="p-3">{item.name}</td>

                  <td>
                    <FaPhone className="inline mr-2" />
                    {item.mobile}
                  </td>

                  <td>
                    <FaMapMarkerAlt className="inline mr-2 text-red-500" />
                    {item.city}
                  </td>

                  <td>{item.shipment}</td>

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