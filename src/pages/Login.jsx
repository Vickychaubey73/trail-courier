export default function Login() {
  return (
    <div className="min-h-screen bg-blue-600 flex items-center justify-center">

      <div className="bg-white w-[420px] rounded-xl shadow-xl p-8">

        <h1 className="text-3xl font-bold text-center text-blue-700">
          Trail Courier
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Management System
        </p>

        <input
          type="text"
          placeholder="Username"
          className="w-full border p-3 rounded-lg mb-4"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 rounded-lg mb-6"
        />

        <button className="w-full bg-blue-600 text-white p-3 rounded-lg">
          Login
        </button>

      </div>

    </div>
  );
}