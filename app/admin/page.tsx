"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    users: 0,
    products: 0,
    stores: 0,
    lowStock: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/users").then((r) => r.json()),
      fetch("/api/products").then((r) => r.json()),
      fetch("/api/stores").then((r) => r.json()),
      fetch("/api/inventory/low-stock").then((r) => r.json()),
    ])
      .then(([users, products, stores, lowStock]) => {
        setStats({
          users: users.users?.length || 0,
          products: products.products?.length || 0,
          stores: stores.stores?.length || 0,
          lowStock: lowStock.inventories?.length || 0,
        });
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching stats:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="text-center py-12">Loading dashboard...</div>;
  }

  const statCards = [
    {
      title: "Total Users",
      value: stats.users,
      href: "/admin/users",
      color: "bg-blue-500",
    },
    {
      title: "Total Products",
      value: stats.products,
      href: "/admin/products",
      color: "bg-green-500",
    },
    {
      title: "Stores",
      value: stats.stores,
      href: "/admin/stores",
      color: "bg-purple-500",
    },
    {
      title: "Low Stock Alerts",
      value: stats.lowStock,
      href: "/admin/inventory?filter=low",
      color: stats.lowStock > 0 ? "bg-red-500" : "bg-gray-500",
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card) => (
          <Link
            key={card.title}
            href={card.href}
            className="bg-white overflow-hidden shadow rounded-lg hover:shadow-lg transition-shadow"
          >
            <div className="p-5">
              <div className="flex items-center">
                <div className={`${card.color} rounded-md p-3`}>
                  <span className="text-white text-2xl">📊</span>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      {card.title}
                    </dt>
                    <dd className="text-lg font-medium text-gray-900">
                      {card.value}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            href="/admin/products/new"
            className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow border-l-4 border-green-500"
          >
            <h3 className="text-lg font-medium text-gray-900">Add Product</h3>
            <p className="mt-2 text-sm text-gray-500">
              Create a new product entry
            </p>
          </Link>
          <Link
            href="/admin/users/new"
            className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow border-l-4 border-blue-500"
          >
            <h3 className="text-lg font-medium text-gray-900">Add User</h3>
            <p className="mt-2 text-sm text-gray-500">Create a new user account</p>
          </Link>
          <Link
            href="/admin/inventory"
            className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow border-l-4 border-purple-500"
          >
            <h3 className="text-lg font-medium text-gray-900">
              Manage Inventory
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Update stock levels across stores
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
