"use client";

import { useState } from "react";
import { useRouter } from "next/navigation"; // 1. Import the Next.js router
import Input from "@/components/utils/Input";
import { shippingdata } from "@/lib/Api/shipping";
import { useMutation } from "@tanstack/react-query";

export default function ShippingPage() {
  const router = useRouter(); // 2. Initialize the router

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    postalCode: "",
    country: "France",
  });

  const [shippingMethod, setShippingMethod] = useState<"standard" | "express">("standard");
  const [error, setError] = useState<string | null>(null);

  const shippingCost = shippingMethod === "express" ? 15 : 0;

  const shippingMutation = useMutation({
    mutationFn: shippingdata,
    onSuccess: () => {
      // 3. Use router.push for smooth, client-side navigation
      router.push("/payment");
    },
    onError: (err: any) => {
      // 4. Catch the hidden API error and display it!
      console.error("API Error:", err);
      setError(err.message || "Failed to submit shipping data. Please try again.");
    }
  });

  // Define cart items and totals so the component can submit and render correctly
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

    shippingMutation.mutate({
      ...form,
      shippingMethod,
      cartItems,
      total,
    });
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
            disabled={shippingMutation.isPending}
            className="mt-8 w-full bg-black text-white py-3 rounded-md hover:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {shippingMutation.isPending ? "Submitting..." : "Submit"}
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