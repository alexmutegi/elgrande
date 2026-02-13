"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";

interface Inventory {
  id: string;
  quantity: number;
  minStockLevel: number;
  maxStockLevel: number | null;
  product: {
    id: string;
    name: string;
    sku: string;
    category: string;
  };
  store: {
    id: string;
    name: string;
  };
}

export default function EditInventoryPage() {
  const router = useRouter();
  const params = useParams();
  const storeId = params.storeId as string;
  const productId = params.productId as string;

  const [inventory, setInventory] = useState<Inventory | null>(null);
  const [formData, setFormData] = useState({
    quantity: 0,
    minStockLevel: 10,
    maxStockLevel: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    fetch(`/api/inventory/${storeId}/${productId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.inventory) {
          setInventory(data.inventory);
          setFormData({
            quantity: data.inventory.quantity,
            minStockLevel: data.inventory.minStockLevel,
            maxStockLevel: data.inventory.maxStockLevel?.toString() || "",
          });
        }
        setFetching(false);
      })
      .catch(() => {
        setError("Failed to load inventory");
        setFetching(false);
      });
  }, [storeId, productId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch(`/api/inventory/${storeId}/${productId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          quantity: parseInt(formData.quantity.toString()),
          minStockLevel: parseInt(formData.minStockLevel.toString()),
          maxStockLevel: formData.maxStockLevel
            ? parseInt(formData.maxStockLevel)
            : undefined,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to update inventory");
        setLoading(false);
        return;
      }

      router.push("/admin/inventory");
    } catch (err) {
      setError("An error occurred. Please try again.");
      setLoading(false);
    }
  };

  if (fetching) {
    return <div className="text-center py-12">Loading inventory...</div>;
  }

  if (!inventory) {
    return (
      <div>
        <div className="mb-6">
          <Link
            href="/admin/inventory"
            className="text-sm text-gray-600 hover:text-gray-900 mb-4 inline-block"
          >
            ← Back to Inventory
          </Link>
        </div>
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          Inventory not found
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <Link
          href="/admin/inventory"
          className="text-sm text-gray-600 hover:text-gray-900 mb-4 inline-block"
        >
          ← Back to Inventory
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Update Inventory</h1>
        <p className="text-gray-600 mt-1">
          {inventory.product.name} at {inventory.store.name}
        </p>
      </div>

      <div className="bg-white shadow rounded-lg p-6 max-w-2xl">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="quantity"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Quantity *
            </label>
            <input
              type="number"
              id="quantity"
              required
              min="0"
              value={formData.quantity}
              onChange={(e) =>
                setFormData({ ...formData, quantity: parseInt(e.target.value) || 0 })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-green-500 focus:border-green-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="minStockLevel"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Minimum Stock Level *
              </label>
              <input
                type="number"
                id="minStockLevel"
                required
                min="0"
                value={formData.minStockLevel}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    minStockLevel: parseInt(e.target.value) || 0,
                  })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-green-500 focus:border-green-500"
              />
            </div>

            <div>
              <label
                htmlFor="maxStockLevel"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Maximum Stock Level
              </label>
              <input
                type="number"
                id="maxStockLevel"
                min="0"
                value={formData.maxStockLevel}
                onChange={(e) =>
                  setFormData({ ...formData, maxStockLevel: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-green-500 focus:border-green-500"
              />
            </div>
          </div>

          <div className="flex justify-end space-x-3">
            <Link
              href="/admin/inventory"
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50"
            >
              {loading ? "Updating..." : "Update Inventory"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
