import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaBox,
  FaClipboardList,
  FaSearch,
  FaUsers,
  FaChartBar,
  FaCog,
  FaSignOutAlt,
  FaShippingFast,
} from "react-icons/fa";

export default function Sidebar() {
  const menu = [
    {
      title: "Dashboard",
      icon: <FaHome />,
      path: "/",
    },
    {
      title: "Create Booking",
      icon: <FaBox />,
      path: "/booking",
    },
    {
      title: "Booking List",
      icon: <FaClipboardList />,
      path: "/bookings",
    },
    {
      title: "Track Parcel",
      icon: <FaSearch />,
      path: "/track",
    },
    {
      title: "Receiver Checker",
      icon: <FaUsers />,
      path: "/receiver",
    },
    {
      title: "Monthly Report",
      icon: <FaChartBar />,
      path: "/report",
    },
    {
      title: "Customers",
      icon: <FaUsers />,
      path: "/customers",
    },
  ];

  return (
    <div className="fixed left-0 top-0 w-72 h-screen bg-blue-700 text-white shadow-lg">

      {/* Logo */}
      <div className="flex items-center gap-3 p-6 border-b border-blue-500">
        <FaShippingFast className="text-4xl" />
        <div>
          <h1 className="text-2xl font-bold">Trail Courier</h1>
          <p className="text-blue-200 text-sm">Management System</p>
        </div>
      </div>

      {/* Menu */}
      <div className="mt-5 px-3">

        {menu.map((item, index) => (
          <NavLink
            key={index}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-4 px-4 py-3 rounded-lg mb-2 transition-all ${
                isActive
                  ? "bg-white text-blue-700 font-bold"
                  : "hover:bg-blue-600"
              }`
            }
          >
            <span className="text-xl">{item.icon}</span>
            <span>{item.title}</span>
          </NavLink>
        ))}

      </div>

      {/* Bottom */}
      <div className="absolute bottom-5 w-full px-3">

        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-600">
          <FaCog />
          Settings
        </button>

        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-600 mt-2">
          <FaSignOutAlt />
          Logout
        </button>

      </div>

    </div>
  );
}