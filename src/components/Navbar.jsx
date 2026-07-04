import { FaBell, FaUserCircle } from "react-icons/fa";

export default function Navbar() {
  return (
    <div className="bg-white shadow h-16 flex justify-between items-center px-8">

      <div>
        <h1 className="text-2xl font-bold">
          Dashboard
        </h1>
      </div>

      <div className="flex items-center gap-5">

        <FaBell className="text-xl cursor-pointer" />

        <div className="flex items-center gap-3">

          <FaUserCircle className="text-4xl text-blue-600" />

          <div>
            <h2 className="font-semibold">
              Admin
            </h2>

            <p className="text-gray-500 text-sm">
              Administrator
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}