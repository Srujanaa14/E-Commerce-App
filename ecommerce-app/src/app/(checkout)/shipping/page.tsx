"use client";

import { useState } from "react";
import Input from "@/components/utils/Input";

export default function ShippingPage() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    postalCode: "",
    country: "France",
  });

  const [shippingMethod, setShippingMethod] = useState<"standard" | "express">("standard");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const shippingCost = shippingMethod === "express" ? 15 : 0;

  // dummy cart items — replace with your real cart state/context
  const cartItems = [
    { id: 1, name: "Product One", qty: 2, price: 29.99 },
    { id: 2, name: "Product Two", qty: 1, price: 49.99 },
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const total = subtotal + shippingCost;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    // basic frontend validation
    if (!form.firstName || !form.lastName || !form.address || !form.city || !form.postalCode) {
      setError("Please fill in all required fields.");
      return;
    }

    setError(null);
    setLoading(true);

    try {
      
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
      
      const res = await fetch(`${apiUrl}/shipping`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          shippingMethod,
          cartItems,
          total,
        }),
      });

      // Ensure the response is JSON before parsing to prevent unexpected HTML parsing errors
      const contentType = res.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        console.error("Received non-JSON response from server");
        throw new Error("Invalid server response. Check that your API URL points to NestJS (port 3001).");
      }

      const data = await res.json();

      if (!res.ok) {
        // NestJS ValidationPipe sends errors in data.message
        const msg = Array.isArray(data.message) ? data.message.join(", ") : data.message;
        setError(msg || "Something went wrong.");
        return;
      }

      // success — redirect to payment page
      window.location.href = "/payment";

    } catch (err) {
      // Log the exact error to the browser's console for debugging
      console.error("Checkout submission error:", err);
      setError("Unable to reach server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-orange-50 flex justify-center py-10 px-4">
      <div className="w-full max-w-6xl flex flex-col lg:flex-row gap-8 items-start">

        {/* Left Column: Shipping Form */}
        <div className="flex-1 w-full bg-gray-100 p-8 rounded-lg shadow-lg">
          <h2 className="text-lg font-semibold mb-6">Shipping Information</h2>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md text-sm">
              {error}
            </div>
          )}

          {/* Form Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="First Name"
              placeholder="John"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
            />
            <Input
              label="Last Name"
              placeholder="Doe"
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
            />

            <div className="md:col-span-2">
              <Input
                label="Address"
                placeholder="123 Main St"
                name="address"
                value={form.address}
                onChange={handleChange}
              />
            </div>

            <Input
              label="City"
              placeholder="Paris"
              name="city"
              value={form.city}
              onChange={handleChange}
            />
            <Input
              label="Postal Code"
              placeholder="75000"
              name="postalCode"
              value={form.postalCode}
              onChange={handleChange}
            />

            <div className="md:col-span-2">
              <label className="text-xs font-medium text-gray-500 uppercase">
                Country
              </label>
              <select
                name="country"
                value={form.country}
                onChange={handleChange}
                className="border rounded-md px-3 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-black"
              >
                <option>France</option>
                <option>USA</option>
                <option>UK</option>
              </select>
            </div>
          </div>

          {/* Shipping Method */}
          <div className="mt-10">
            <h3 className="text-lg font-semibold mb-4">Shipping Method</h3>

            {/* Standard */}
            <div
              onClick={() => setShippingMethod("standard")}
              className={`border rounded-md p-4 flex justify-between items-center mb-3 cursor-pointer transition ${
                shippingMethod === "standard"
                  ? "border-black bg-white"
                  : "border-gray-200"
              }`}
            >
              <div>
                <p className="font-medium">Standard Delivery</p>
                <p className="text-sm text-gray-500">3–5 business days</p>
              </div>
              <p className="text-sm font-medium">Free</p>
            </div>

            {/* Express */}
            <div
              onClick={() => setShippingMethod("express")}
              className={`border rounded-md p-4 flex justify-between items-center cursor-pointer transition ${
                shippingMethod === "express"
                  ? "border-black bg-white"
                  : "border-gray-200"
              }`}
            >
              <div>
                <p className="font-medium">Express Priority</p>
                <p className="text-sm text-gray-500">Next business day</p>
              </div>
              <p className="text-sm font-medium">€15.00</p>
            </div>
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="mt-8 w-full bg-black text-white py-3 rounded-md hover:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Processing..." : "Continue to Payment"}
          </button>
        </div>

        {/* Right Column: Order Summary */}
        <div className="w-full lg:w-1/3 flex flex-col gap-4">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-lg font-semibold mb-4">Order Summary</h3>

            {/* Cart Items */}
            <div className="flex flex-col gap-3 mb-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    {item.name} × {item.qty}
                  </span>
                  <span className="font-medium">
                    €{(item.price * item.qty).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 flex flex-col gap-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span>€{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Shipping</span>
                <span>{shippingCost === 0 ? "Free" : `€${shippingCost.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between font-semibold text-base border-t pt-3 mt-1">
                <span>Total</span>
                <span>€{total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}