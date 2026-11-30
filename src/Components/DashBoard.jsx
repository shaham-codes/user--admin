import React from "react";
import { useNavigate } from "react-router-dom";

function DashBoard() {
  const navigate = useNavigate();
  const user = JSON.parse(
    localStorage.getItem("loggedInUser")
  );







  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <nav className="flex items-center justify-between border-b border-gray-800 px-6 py-4">
        <h1 className="text-xl font-bold text-indigo-400">
          MyDashboard
        </h1>

        <button
          onClick={() =>{localStorage.removeItem("isLoggedIn") ;navigate("/signin")}}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium transition hover:bg-indigo-500">
          Logout
        </button>
      </nav>

    
      <main className="mx-auto max-w-7xl px-6 py-10">
        {/* Welcome */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold">
            Welcome {user.name} 👋
          </h2>

          <p className="mt-2 text-gray-400">
            {user.email}
          </p>
        </div>

      
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6">
            <p className="text-sm text-gray-400">Total Users</p>
            <h3 className="mt-3 text-3xl font-bold">120</h3>
            <p className="mt-2 text-sm text-green-400">
              +12% this month
            </p>
          </div>

          <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6">
            <p className="text-sm text-gray-400">Active Users</p>
            <h3 className="mt-3 text-3xl font-bold">86</h3>
            <p className="mt-2 text-sm text-indigo-400">
              Currently active
            </p>
          </div>

          <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6">
            <p className="text-sm text-gray-400">Account Status</p>
            <h3 className="mt-3 text-3xl font-bold">Active</h3>
            <p className="mt-2 text-sm text-green-400">
              Your account is active
            </p>
          </div>
        </div>

        
        <div className="mt-8 rounded-2xl border border-gray-800 bg-gray-900 p-6">
          <h3 className="mb-5 text-xl font-semibold">
            Recent Activity
          </h3>

          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-gray-800 pb-4">
              <div>
                <p className="font-medium">Account created</p>
                <p className="mt-1 text-sm text-gray-400">
                  Your account was successfully created.
                </p>
              </div>

              <span className="text-sm text-green-400">
                Completed
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Dashboard visited</p>
                <p className="mt-1 text-sm text-gray-400">
                  You opened your dashboard.
                </p>
              </div>

              <span className="text-sm text-indigo-400">
                Recent
              </span>
            </div>
          </div>
        </div>


        <div className="mt-8 rounded-2xl border border-gray-800 bg-gray-900 p-6">
          <h3 className="mb-5 text-xl font-semibold">
            Quick Actions
          </h3>

          <div className="flex flex-wrap gap-4">
            <button className="rounded-lg bg-indigo-600 px-5 py-3 font-medium transition hover:bg-indigo-500">
              Edit Profile
            </button>

            <button className="rounded-lg border border-gray-700 px-5 py-3 font-medium transition hover:bg-gray-800">
              Settings
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default DashBoard;