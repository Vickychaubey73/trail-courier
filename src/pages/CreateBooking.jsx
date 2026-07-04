import Layout from "../components/Layout";
import Navbar from "../components/Navbar";
import { useState } from "react";

export default function CreateBooking() {

  const [trackingId] = useState(
    "TRL" + Math.floor(100000 + Math.random() * 900000)
  );

  return (
    <Layout>
      <Navbar />

      <div className="p-6 bg-gray-100 min-h-screen">

        <div className="bg-white rounded-2xl shadow-lg p-8">

          <div className="flex justify-between items-center mb-8">

            <div>

              <h1 className="text-3xl font-bold text-blue-700">
                📦 Create Booking
              </h1>

              <p className="text-gray-500">
                Fill all shipment details
              </p>

            </div>

            <div className="bg-blue-100 px-5 py-3 rounded-xl">

              <p className="text-gray-500 text-sm">
                Tracking ID
              </p>

              <h2 className="font-bold text-blue-700">
                {trackingId}
              </h2>

            </div>

          </div>

          <div className="grid grid-cols-2 gap-6">

            <div>

              <label className="font-semibold">
                Booking Date
              </label>

              <input
                type="date"
                className="w-full border rounded-lg p-3 mt-2"
              />

            </div>

            <div>

              <label className="font-semibold">
                Booking Time
              </label>

              <input
                type="time"
                className="w-full border rounded-lg p-3 mt-2"
              />

            </div>

            <div>

              <label className="font-semibold">
                Sender Name
              </label>

              <input
                type="text"
                placeholder="Enter Sender Name"
                className="w-full border rounded-lg p-3 mt-2"
              />

            </div>

            <div>

              <label className="font-semibold">
                Sender Mobile
              </label>

              <input
                type="text"
                placeholder="9876543210"
                className="w-full border rounded-lg p-3 mt-2"
              />

            </div>

            <div>

              <label className="font-semibold">
                Sender City
              </label>

              <input
                type="text"
                placeholder="Jaipur"
                className="w-full border rounded-lg p-3 mt-2"
              />

            </div>

            <div>

              <label className="font-semibold">
                Sender Pincode
              </label>

              <input
                type="text"
                placeholder="302001"
                className="w-full border rounded-lg p-3 mt-2"
              />

            </div>

            <div className="col-span-2">

              <label className="font-semibold">
                Sender Address
              </label>

              <textarea
                rows="3"
                className="w-full border rounded-lg p-3 mt-2"
              ></textarea>

            </div>

            <div>

              <label className="font-semibold">
                Receiver Name
              </label>

              <input
                type="text"
                placeholder="Receiver Name"
                className="w-full border rounded-lg p-3 mt-2"
              />

            </div>

            <div>

              <label className="font-semibold">
                Receiver Mobile
              </label>

              <input
                type="text"
                placeholder="Receiver Mobile"
                className="w-full border rounded-lg p-3 mt-2"
              />

            </div>

            <div>

              <label className="font-semibold">
                Receiver City
              </label>

              <input
                type="text"
                placeholder="Delhi"
                className="w-full border rounded-lg p-3 mt-2"
              />

            </div>

            <div>

              <label className="font-semibold">
                Receiver Pincode
              </label>

              <input
                type="text"
                placeholder="110001"
                className="w-full border rounded-lg p-3 mt-2"
              />

            </div>
                        <div className="col-span-2">

              <label className="font-semibold">
                Receiver Address
              </label>

              <textarea
                rows="3"
                className="w-full border rounded-lg p-3 mt-2"
              ></textarea>

            </div>

            <div>

              <label className="font-semibold">
                Parcel Weight (KG)
              </label>

              <input
                type="number"
                placeholder="2.5"
                className="w-full border rounded-lg p-3 mt-2"
              />

            </div>

            <div>

              <label className="font-semibold">
                Parcel Type
              </label>

              <select className="w-full border rounded-lg p-3 mt-2">
                <option>Document</option>
                <option>Box</option>
                <option>Electronics</option>
                <option>Clothes</option>
                <option>Fragile</option>
              </select>

            </div>

            <div>

              <label className="font-semibold">
                Delivery Type
              </label>

              <select className="w-full border rounded-lg p-3 mt-2">
                <option>Standard</option>
                <option>Express</option>
                <option>Same Day</option>
              </select>

            </div>

            <div>

              <label className="font-semibold">
                Payment Mode
              </label>

              <select className="w-full border rounded-lg p-3 mt-2">
                <option>Paid</option>
                <option>COD</option>
                <option>UPI</option>
                <option>Cash</option>
              </select>

            </div>

            <div>

              <label className="font-semibold">
                Courier Charge
              </label>

              <input
                type="number"
                placeholder="350"
                className="w-full border rounded-lg p-3 mt-2"
              />

            </div>

            <div>

              <label className="font-semibold">
                GST
              </label>

              <input
                type="number"
                placeholder="18"
                className="w-full border rounded-lg p-3 mt-2"
              />

            </div>

            <div>

              <label className="font-semibold">
                Discount
              </label>

              <input
                type="number"
                placeholder="0"
                className="w-full border rounded-lg p-3 mt-2"
              />

            </div>

            <div>

              <label className="font-semibold">
                Total Amount
              </label>

              <input
                value="₹450"
                readOnly
                className="w-full border rounded-lg p-3 mt-2 bg-gray-100"
              />

            </div>

            <div className="col-span-2">

              <label className="font-semibold">
                Remarks
              </label>

              <textarea
                rows="3"
                className="w-full border rounded-lg p-3 mt-2"
              ></textarea>

            </div>

            <div className="col-span-2 bg-blue-50 border border-blue-200 rounded-xl p-5">

              <h2 className="text-xl font-bold text-blue-700 mb-4">
                Booking Preview
              </h2>

              <div className="grid grid-cols-2 gap-4">

                <p><b>Tracking ID:</b> {trackingId}</p>
                <p><b>Status:</b> Booked</p>
                <p><b>Payment:</b> Paid</p>
                <p><b>Total:</b> ₹450</p>

              </div>

            </div>

          </div>

          <div className="flex gap-4 mt-8">

            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
              Save Booking
            </button>

            <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700">
              Print Receipt
            </button>

            <button className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600">
              Reset
            </button>

          </div>

        </div>

      </div>

    </Layout>
  );
}