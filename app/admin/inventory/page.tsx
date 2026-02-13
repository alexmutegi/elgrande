"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Inventory {
  id: string;
  quantity: number;
  minStockLevel: number;
  product: {
    id: string;
    name: string;
    sku: string;
    category: string;
    imageUrl?: string | null;
  };
  store: {
    id: string;
    name: string;
  };
}

export default function InventoryPage() {
  const [inventories, setInventories] = useState<Inventory[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedStore, setSelectedStore] = useState("");
  const [stores, setStores] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/stores")
      .then((res) => res.json())
      .then((data) => {
        setStores(data.stores || []);
      });
  }, []);

  useEffect(() => {
    const url = selectedStore
      ? `/api/inventory?storeId=${selectedStore}`
      : "/api/inventory";
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setInventories(data.inventories || []);
        setLoading(false);
      });
  }, [selectedStore]);

  if (loading) {
    return <div className="text-center py-12">Loading inventory...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Inventory</h1>
      </div>

      <div className="mb-4">
        <select
          value={selectedStore}
          onChange={(e) => setSelectedStore(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg"
        >
          <option value="">All Stores</option>
          {stores.map((store) => (
            <option key={store.id} value={store.id}>
              {store.name}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {inventories.map((inv) => (
            <li key={inv.id}>
              <Link
                href={`/admin/inventory/${inv.store.id}/${inv.product.id}`}
                className="block hover:bg-gray-50"
              >
                <div className="px-4 py-4 sm:px-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      {inv.product.imageUrl ? (
                        <img
                          src={inv.product.imageUrl}
                          alt={inv.product.name}
                          className="h-12 w-12 object-cover rounded border border-gray-200"
                        />
                      ) : (
                        <div className="h-12 w-12 bg-gray-100 rounded border border-gray-200 flex items-center justify-center">
                          <span className="text-gray-400">📦</span>
                        </div>
                      )}
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {inv.product.name}
                        </p>
                        <p className="text-sm text-gray-500">
                          {inv.store.name} | SKU: {inv.product.sku} | Category:{" "}
                          {inv.product.category}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p
                        className={`text-lg font-semibold ${inv.quantity <= inv.minStockLevel
                            ? "text-red-600"
                            : "text-gray-900"
                          }`}
                      >
                        {inv.quantity}
                      </p>
                      <p className="text-xs text-gray-500">
                        Min: {inv.minStockLevel}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
