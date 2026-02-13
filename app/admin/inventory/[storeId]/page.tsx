"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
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
  };
  store: {
    id: string;
    name: string;
  };
}

export default function StoreInventoryPage() {
  const params = useParams();
  const storeId = params.storeId as string;

  const [inventories, setInventories] = useState<Inventory[]>([]);
  const [store, setStore] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch(`/api/stores/${storeId}`).then((r) => r.json()),
      fetch(`/api/inventory?storeId=${storeId}`).then((r) => r.json()),
    ])
      .then(([storeData, inventoryData]) => {
        setStore(storeData.store);
        setInventories(inventoryData.inventories || []);
        setLoading(false);
      });
  }, [storeId]);

  if (loading) {
    return <div className="text-center py-12">Loading inventory...</div>;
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
        <h1 className="text-2xl font-bold text-gray-900">
          {store?.name || "Store"} Inventory
        </h1>
        <p className="text-gray-600 mt-1">{store?.location}</p>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {inventories.length === 0 ? (
            <li className="px-4 py-8 text-center text-gray-500">
              No inventory found for this store
            </li>
          ) : (
            inventories.map((inv) => (
              <li key={inv.id}>
                <Link
                  href={`/admin/inventory/${inv.store.id}/${inv.product.id}`}
                  className="block hover:bg-gray-50"
                >
                  <div className="px-4 py-4 sm:px-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {inv.product.name}
                        </p>
                        <p className="text-sm text-gray-500">
                          SKU: {inv.product.sku} | Category:{" "}
                          {inv.product.category}
                        </p>
                      </div>
                      <div className="text-right">
                        <p
                          className={`text-lg font-semibold ${
                            inv.quantity <= inv.minStockLevel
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
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
