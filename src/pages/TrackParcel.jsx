import Layout from "../components/Layout";
import Navbar from "../components/Navbar";
import { FaSearch, FaBox, FaTruck, FaCheckCircle } from "react-icons/fa";

export default function TrackParcel() {
  return (
    <Layout>
      <Navbar />

      <div className="p-6 bg-gray-100 min-h-screen">

        <div className="bg-white rounded-xl shadow p-6">

          <h1 className="text-3xl font-bold text-blue-700 mb-6">
            🔍 Track Parcel
          </h1>

          <div className="flex gap-4">

            <input
              type="text"
              placeholder="Enter Tracking ID"
              className="border p-3 rounded-lg flex-1"
            />

            <button className="bg-blue-600 text-white px-6 rounded-lg hover:bg-blue-700">
              <FaSearch />
            </button>

          </div>

        </div>

        <div className="bg-white rounded-xl shadow mt-8 p-6">

          <h2 className="text-2xl font-bold mb-5">
            Shipment Details
          </h2>

          <div className="grid grid-cols-2 gap-5">

            <div>
              <p><b>Tracking ID:</b> TRL100001</p>
              <p><b>Sender:</b> Rahul Sharma</p>
              <p><b>Receiver:</b> Amit Kumar</p>
              <p><b>Mobile:</b> 9876543210</p>
            </div>

            <div>
              <p><b>Status:</b> In Transit</p>
              <p><b>Courier Charge:</b> ₹450</p>
              <p><b>Booking Date:</b> 10-07-2026</p>
              <p><b>Expected Delivery:</b> 13-07-2026</p>
            </div>

          </div>

        </div>

        <div className="bg-white rounded-xl shadow mt-8 p-6">

          <h2 className="text-2xl font-bold mb-6">
            Tracking Timeline
          </h2>

          <div className="space-y-6">

            <div className="flex items-center gap-4">
              <FaBox className="text-blue-600 text-2xl" />
              <div>
                <h3 className="font-bold">Booking Created</h3>
                <p className="text-gray-500">10 Jul 2026 - Jaipur</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <FaTruck className="text-yellow-500 text-2xl" />
              <div>
                <h3 className="font-bold">In Transit</h3>
                <p className="text-gray-500">11 Jul 2026 - Delhi Hub</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <FaCheckCircle className="text-green-600 text-2xl" />
              <div>
                <h3 className="font-bold">Expected Delivery</h3>
                <p className="text-gray-500">13 Jul 2026</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </Layout>
  );
}