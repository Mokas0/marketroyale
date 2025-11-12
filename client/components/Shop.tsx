'use client';

import React, { useState, useEffect } from 'react';

interface Listing {
  id: string;
  sellerId: string;
  jokerId: string;
  price: number;
  createdAt: number;
}

interface ShopProps {
  onBackToMenu: () => void;
}

export default function Shop({ onBackToMenu }: ShopProps) {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchListings();
  }, []);

  const fetchListings = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/shop/listings');
      const data = await response.json();
      setListings(data);
    } catch (error) {
      console.error('Error fetching listings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePurchase = async (listingId: string) => {
    try {
      const response = await fetch('http://localhost:3001/api/shop/purchase', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          listingId,
          buyerId: 'temp_buyer_id', // Replace with actual player ID
        }),
      });

      const result = await response.json();
      if (result.success) {
        alert('Purchase successful!');
        fetchListings();
      } else {
        alert(`Purchase failed: ${result.error}`);
      }
    } catch (error) {
      console.error('Error purchasing:', error);
      alert('Purchase failed');
    }
  };

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">Shop / Bazaar</h1>
          <button
            onClick={onBackToMenu}
            className="px-6 py-3 bg-gray-700 rounded-lg hover:bg-gray-600"
          >
            Back to Menu
          </button>
        </div>

        {loading ? (
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white mx-auto"></div>
            <p className="mt-4">Loading listings...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {listings.length === 0 ? (
              <div className="col-span-full text-center text-gray-400">
                No listings available
              </div>
            ) : (
              listings.map((listing) => (
                <div
                  key={listing.id}
                  className="bg-gray-800 rounded-lg p-6 border-2 border-gray-700"
                >
                  <div className="mb-4">
                    <h3 className="text-xl font-bold mb-2">Joker #{listing.jokerId}</h3>
                    <p className="text-gray-400 text-sm">Seller: {listing.sellerId.substring(0, 8)}...</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-yellow-400">
                      {listing.price} chips
                    </span>
                    <button
                      onClick={() => handlePurchase(listing.id)}
                      className="px-4 py-2 bg-green-600 rounded-lg hover:bg-green-700"
                    >
                      Buy
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

