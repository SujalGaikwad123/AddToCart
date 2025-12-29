import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Success = () => {
  const [order, setOrder] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = window.localStorage.getItem("lastOrder");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setOrder(parsed);
      } catch (e) {
        console.error("Invalid lastOrder data");
      }
    }
  }, []);

  const amountText =
    order && typeof order.totalAmount === "number"
      ? "₹" + order.totalAmount.toLocaleString("en-IN")
      : "₹—";

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-emerald-100 flex items-center justify-center px-4 py-10 md:py-20">
      <div className="w-full max-w-2xl">
        {/* Main Success Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-emerald-200/50 animate-slide-up">
          {/* Top Accent Bar */}
          <div className="h-1 bg-gradient-to-r from-emerald-500 via-green-500 to-emerald-500"></div>

          {/* Content Container */}
          <div className="p-6 md:p-12">
            {/* Success Icon & Header */}
            <div className="flex flex-col items-center text-center gap-6 mb-10">
              {/* Animated Checkmark Circle */}
              <div className="relative">
                <div className="absolute inset-0 bg-emerald-400 rounded-full opacity-20 animate-pulse"></div>
                <div className="h-20 w-20 md:h-24 md:w-24 rounded-full bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center shadow-xl transform hover:scale-110 transition-transform duration-300">
                  <svg
                    className="w-10 h-10 md:w-12 md:h-12 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              </div>

              {/* Success Message */}
              <div>
                <p className="text-xs md:text-sm font-bold text-emerald-600 uppercase tracking-widest mb-2">
                  ✨ Payment Successful ✨
                </p>
                <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-2">
                  Order Confirmed!
                </h1>
                <p className="text-gray-600 text-sm md:text-base">
                  Thank you for your purchase. Your order has been processed successfully.
                </p>
              </div>
            </div>

            {/* Amount Highlight */}
            <div className="mt-8 mb-10 flex justify-center">
              <div className="px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-green-50 border-2 border-emerald-300 shadow-md">
                <p className="text-gray-600 text-sm font-medium mb-1">Total Amount Paid</p>
                <p className="text-3xl md:text-4xl font-black text-emerald-600">
                  {amountText}
                </p>
              </div>
            </div>

            {/* Payment Details Card */}
            <div className="mb-8 bg-gradient-to-br from-slate-50 to-emerald-50 rounded-2xl p-6 md:p-8 border border-emerald-200/50 shadow-md">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-emerald-100 rounded-lg">
                  <svg
                    className="w-5 h-5 text-emerald-600"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 1C6.48 1 2 5.48 2 11s4.48 10 10 10 10-4.48 10-10S17.52 1 12 1zm-2 15l-5-5 1.41-1.41L10 12.17l7.59-7.59L19 6l-9 9z" />
                  </svg>
                </div>
                <h2 className="text-lg md:text-xl font-bold text-gray-900">
                  Payment Details
                </h2>
              </div>

              <div className="space-y-4">
                {/* Transaction ID */}
                <div className="flex justify-between items-center p-3 rounded-lg bg-white/50 hover:bg-white transition-colors">
                  <span className="text-gray-700 font-medium">Transaction ID</span>
                  <span className="text-sm font-mono text-emerald-600 font-bold">
                    {order?.transactionId || "—"}
                  </span>
                </div>

                {/* Amount Paid */}
                <div className="flex justify-between items-center p-3 rounded-lg bg-white/50 hover:bg-white transition-colors">
                  <span className="text-gray-700 font-medium">Amount Paid</span>
                  <span className="text-lg font-black text-emerald-600">
                    {amountText}
                  </span>
                </div>

                {/* Payment Method */}
                <div className="flex justify-between items-center p-3 rounded-lg bg-white/50 hover:bg-white transition-colors">
                  <span className="text-gray-700 font-medium">Payment Method</span>
                  <span className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-emerald-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20 8H4V6h16m0 12H4v-6h16m0-8H2c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h20c1.1 0 2-.9 2-2V2c0-1.1-.9-2-2-2z" />
                    </svg>
                    <span className="font-semibold">{order?.paymentMethod || "Card"}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            {order?.items?.length ? (
              <div className="mb-10 bg-white rounded-2xl p-6 md:p-8 border border-gray-200/50 shadow-md">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <svg
                        className="w-5 h-5 text-blue-600"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-1-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
                      </svg>
                    </div>
                    <div>
                      <h2 className="text-lg md:text-xl font-bold text-gray-900">
                        Order Summary
                      </h2>
                      <p className="text-sm text-gray-500">
                        {order.items.length} item{order.items.length !== 1 ? "s" : ""}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="divide-y divide-gray-200 max-h-72 overflow-y-auto pr-2">
                  {order.items.map((item, index) => (
                    <div
                      key={item.id}
                      className="py-4 flex items-center justify-between hover:bg-gray-50/50 px-2 rounded-lg transition-colors"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div className="flex items-center gap-4 flex-1 min-w-0">
                        {/* Product Image */}
                        <div className="flex-shrink-0">
                          <img
                            src={item.img}
                            alt={item.model}
                            className="h-16 w-16 rounded-lg object-contain bg-gray-100 p-2 shadow-md border border-gray-200"
                          />
                        </div>

                        {/* Product Info */}
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-gray-900 text-sm md:text-base truncate">
                            {item.model}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            <span className="font-semibold">Qty:</span> {item.count} ×{" "}
                            <span className="font-semibold">₹{item.price.toLocaleString("en-IN")}</span>
                          </p>
                        </div>
                      </div>

                      {/* Item Total */}
                      <div className="flex-shrink-0 text-right ml-4">
                        <p className="font-black text-emerald-600 text-sm md:text-base">
                          ₹{(item.price * item.count).toLocaleString("en-IN")}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mb-10 text-center py-8 text-gray-400">
                <p className="text-sm">(No order details found)</p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate("/")}
                className="px-8 py-3 rounded-lg bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white text-sm md:text-base font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M10 19v-5h4v5c0 .55.45 1 1 1h3c.55 0 1-.45 1-1v-7h1.7c.46 0 .68-.57.33-.87L12.67 3.6c-.38-.34-.92-.34-1.3 0L2.97 10.13c-.34.3-.13.87.33.87H5v7c0 .55.45 1 1 1h3c.55 0 1-.45 1-1z" />
                </svg>
                Continue Shopping
              </button>

              <button
                onClick={() => navigate("/cart")}
                className="px-8 py-3 rounded-lg border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-50 text-sm md:text-base font-bold transition-all duration-300 flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-1-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
                </svg>
                View Cart
              </button>
            </div>
          </div>
        </div>

        {/* Trust Badge */}
        <div className="mt-8 text-center">
          <p className="text-xs text-gray-500 flex items-center justify-center gap-2">
            <svg className="w-4 h-4 text-emerald-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
            </svg>
            Secure payment powered by Stripe
          </p>
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-slide-up {
          animation: slide-up 0.6s ease-out;
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.7;
          }
        }

        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        /* Scrollbar styling */
        div::-webkit-scrollbar {
          width: 6px;
        }

        div::-webkit-scrollbar-track {
          background: transparent;
        }

        div::-webkit-scrollbar-thumb {
          background: #d1fae5;
          border-radius: 3px;
        }

        div::-webkit-scrollbar-thumb:hover {
          background: #a7f3d0;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-slide-up,
          .animate-pulse {
            animation: none;
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default Success;
