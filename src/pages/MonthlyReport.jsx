import Layout from "../components/Layout";
import Navbar from "../components/Navbar";
import {
  FaRupeeSign,
  FaBoxOpen,
  FaTruck,
  FaCheckCircle,
  FaFileExcel,
  FaPrint,
} from "react-icons/fa";

export default function MonthlyReport() {
  return (
    <Layout>
      <Navbar />

      <div className="p-6 bg-gray-100 min-h-screen">

        <h1 className="text-3xl font-bold mb-6 text-blue-700">
          📈 Monthly Report
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          <div className="bg-white rounded-xl shadow p-5">
            <FaBoxOpen className="text-4xl text-blue-600 mb-3" />
            <p>Total Bookings</p>
            <h1 className="text-3xl font-bold">580</h1>
          </div>

          <div className="bg-white rounded-xl shadow p-5">
            <FaCheckCircle className="text-4xl text-green-600 mb-3" />
            <p>Delivered</p>
            <h1 className="text-3xl font-bold">540</h1>
          </div>

          <div className="bg-white rounded-xl shadow p-5">
            <FaTruck className="text-4xl text-yellow-500 mb-3" />
            <p>In Transit</p>
            <h1 className="text-3xl font-bold">32</h1>
          </div>

          <div className="bg-white rounded-xl shadow p-5">
            <FaRupeeSign className="text-4xl text-purple-600 mb-3" />
            <p>Revenue</p>
            <h1 className="text-3xl font-bold">₹2,48,650</h1>
          </div>

        </div>

        <div className="bg-white rounded-xl shadow mt-8 p-6">

          <h2 className="text-2xl font-bold mb-4">
            Monthly Summary
          </h2>

          <table className="w-full">

            <thead className="bg-blue-600 text-white">

              <tr>
                <th className="p-3">Month</th>
                <th>Bookings</th>
                <th>Revenue</th>
                <th>Delivered</th>
                <th>Pending</th>
              </tr>

            </thead>

            <tbody>

              <tr className="text-center border-b">
                <td className="p-3">January</td>
                <td>580</td>
                <td>₹2,48,650</td>
                <td>540</td>
                <td>40</td>
              </tr>

              <tr className="text-center border-b">
                <td className="p-3">February</td>
                <td>610</td>
                <td>₹2,72,400</td>
                <td>590</td>
                <td>20</td>
              </tr>

              <tr className="text-center">
                <td className="p-3">March</td>
                <td>640</td>
                <td>₹3,10,000</td>
                <td>620</td>
                <td>20</td>
              </tr>

            </tbody>

          </table>

          <div className="flex gap-4 mt-8">

            <button className="bg-green-600 text-white px-5 py-3 rounded-lg flex items-center gap-2">
              <FaFileExcel />
              Export Excel
            </button>

            <button className="bg-blue-600 text-white px-5 py-3 rounded-lg flex items-center gap-2">
              <FaPrint />
              Print Report
            </button>

          </div>

        </div>

      </div>
    </Layout>
  );
}