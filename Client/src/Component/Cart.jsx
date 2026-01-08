/* eslint-disable react/prop-types */
import { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";

const Cart = ({ cartAllProduct, setCartAllProduct }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleIncrement = (id) => {
    setCartAllProduct((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, count: item.count + 1 } : item
      )
    );
  };

  const handleDecrement = (id) => {
    setCartAllProduct((prevCart) =>
      prevCart.map((item) =>
        item.id === id && item.count > 1
          ? { ...item, count: item.count - 1 }
          : item
      )
    );
  };

  const handleDeleteItem = (id) => {
    const filteredItem = cartAllProduct.filter((item) => item.id !== id);
    setCartAllProduct(filteredItem);
  };

  const totalPriceItem = cartAllProduct.map(
    (product) => product.price * product.count
  );
  const totalPrice = totalPriceItem.reduce((acc, curr) => acc + curr, 0);

  const handleCheckout = async () => {
    try {
      setIsLoading(true); // loader ON

      // 1) Save order to localStorage (so Success page can read it)
      const totalAmount = totalPrice;
      const orderData = {
        items: cartAllProduct,
        totalAmount,
        userName: "Guest User",
        email: "guest@example.com",
        phone: "+91-9876543210",
        transactionId: "TXN" + Date.now(),
        paymentMethod: "Card",
      };

      localStorage.setItem("lastOrder", JSON.stringify(orderData));
      console.log("🔥 lastOrder SAVED:", orderData);
      console.log("🔥 Raw from LS:", localStorage.getItem("lastOrder"));

      // 2) Load stripe & call backend
      const stripe = await loadStripe(
        import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY ||
          "pk_test_51RmXF7Q7LO6b0ZmrJq87GutlVCx5aoMHVjLV95SGyIM2w0gwKEVhIwthDKMeJL8cVmgPKTwVMeTs2kwp56lvGrFT00oV3GfQav"
      );

      if (!stripe) {
        alert("Payment service load nahi ho paaya. Please try again.");
        setIsLoading(false);
        return;
      }

      const response = await fetch("https://addtocart-kxj9.onrender.com/api/makepayment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cartAllProduct),
      });

      console.log("Network response status:", response.status, response.statusText);

      let sessionData = null;
      try {
        sessionData = await response.json();
      } catch (e) {
        const text = await response.text();
        console.error("Could not parse JSON from backend. Raw text:", text);
        alert("Payment server returned invalid response. Check console for details.");
        setIsLoading(false);
        return;
      }

      console.log("Backend sessionData:", sessionData);

      // If backend returns checkout url directly
      if (sessionData?.url) {
        window.location.href = sessionData.url;
        return;
      }

      // If backend returns session id
      if (sessionData?.id) {
        const { error } = await stripe.redirectToCheckout({
          sessionId: sessionData.id,
        });
        if (error) {
          console.error("Stripe redirectToCheckout error:", error);
          alert("Problem redirecting to Stripe. See console.");
        }
        return;
      }

      console.error("Unexpected sessionData format:", sessionData);
      alert("Payment server returned unexpected data. Check console.");
    } catch (err) {
      console.error("handleCheckout error:", err);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 py-8 px-4 md:px-6">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto mb-12">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent mb-2">
            Shopping Cart
          </h1>
          <p className="text-gray-600 text-lg">
            You have <span className="font-bold text-blue-600">{cartAllProduct.length}</span> item{cartAllProduct.length !== 1 ? 's' : ''} in your cart
          </p>
        </div>

        {cartAllProduct.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items Section */}
            <div className="lg:col-span-2">
              <div className="space-y-4">
                {cartAllProduct.map((product, index) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-blue-300 group animate-slide-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {/* Top accent line */}
                    <div className="h-1 bg-gradient-to-r from-blue-500 to-cyan-500"></div>

                    <div className="p-4 md:p-6 flex gap-4 md:gap-6">
                      {/* Product Image */}
                      <div className="flex-shrink-0">
                        <div className="w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-gray-100 to-gray-50 rounded-lg flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform duration-300">
                          <img
                            src={product.img}
                            alt={product.model}
                            className="w-full h-full object-contain p-2 md:p-4"
                          />
                        </div>
                      </div>

                      {/* Product Details */}
                      <div className="flex-1 flex flex-col gap-2">
                        <div className="flex justify-between items-start gap-2">
                          <div className="flex-1">
                            <h3 className="text-lg md:text-xl font-bold text-gray-900 uppercase tracking-wider">
                              {product.model}
                            </h3>
                            <p className="text-sm text-gray-600 mt-1">
                              Brand: <span className="font-semibold text-blue-600">{product.brand}</span>
                            </p>
                          </div>
                          {/* Delete Button */}
                          <button
                            onClick={() => handleDeleteItem(product.id)}
                            className="p-2 hover:bg-red-50 rounded-lg transition-colors duration-200 group/delete"
                          >
                            <i className="fa-solid fa-trash text-red-500 text-xl group-hover/delete:scale-110 transition-transform"></i>
                          </button>
                        </div>

                        {/* Product Specs */}
                        <div className="flex flex-wrap gap-4 text-sm text-gray-600 my-2">
                          <span className="flex items-center gap-1">
                            <span className="font-semibold">Storage:</span> {product.space}
                          </span>
                          {product.camera && (
                            <span className="flex items-center gap-1">
                              <span className="font-semibold">Camera:</span> {product.camera}
                            </span>
                          )}
                        </div>

                        {/* Price and Quantity Row */}
                        <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-200">
                          {/* Price */}
                          <div className="flex items-baseline gap-1">
                            <span className="text-lg font-bold text-orange-500">₹</span>
                            <span className="text-2xl md:text-3xl font-black text-gray-900">
                              {(product.price * product.count).toLocaleString("en-IN")}
                            </span>
                            <span className="text-sm text-gray-500 ml-2">
                              (₹{product.price.toLocaleString("en-IN")} × {product.count})
                            </span>
                          </div>

                          {/* Quantity Controls */}
                          <div className="flex items-center gap-2 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-1">
                            <button
                              onClick={() => handleDecrement(product.id)}
                              className="w-8 h-8 flex items-center justify-center bg-white rounded-md hover:bg-red-50 hover:text-red-600 transition-colors duration-200 font-bold text-gray-700"
                            >
                              −
                            </button>
                            <span className="w-8 text-center font-bold text-gray-900">
                              {product.count}
                            </span>
                            <button
                              onClick={() => handleIncrement(product.id)}
                              className="w-8 h-8 flex items-center justify-center bg-white rounded-md hover:bg-green-50 hover:text-green-600 transition-colors duration-200 font-bold text-gray-700"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        {/* Description */}
                        {product.description && (
                          <p className="text-xs text-gray-500 mt-2 italic">{product.description}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Price Summary Section */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 sticky top-4 animate-slide-up"
                style={{ animationDelay: "150ms" }}>
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-4">
                  <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2">
                    <span className="text-2xl">💳</span> Price Summary
                  </h2>
                </div>

                {/* Summary Items */}
                <div className="divide-y divide-gray-200">
                  {/* Total Items */}
                  <div className="p-4 md:p-6 flex justify-between items-center hover:bg-gray-50 transition-colors">
                    <p className="text-gray-700 font-semibold">Total Items</p>
                    <p className="text-lg font-bold text-blue-600">{cartAllProduct.length}</p>
                  </div>

                  {/* Total Amount */}
                  <div className="p-4 md:p-6 flex justify-between items-center hover:bg-gray-50 transition-colors">
                    <p className="text-gray-700 font-semibold">Subtotal</p>
                    <p className="text-xl font-bold text-gray-900">
                      {totalPrice.toLocaleString("en-IN", {
                        maximumFractionDigits: 0,
                        style: "currency",
                        currency: "INR",
                      })}
                    </p>
                  </div>

                  {/* Delivery Charges */}
                  <div className="p-4 md:p-6 flex justify-between items-center hover:bg-gray-50 transition-colors">
                    <p className="text-gray-700 font-semibold">Delivery</p>
                    <div className="flex items-center gap-2">
                      <span className="line-through text-gray-400 text-sm">
                        ₹{cartAllProduct.length * 20}
                      </span>
                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded-lg text-xs font-bold">
                        FREE
                      </span>
                    </div>
                  </div>

                  {/* Final Total */}
                  <div className="p-4 md:p-6 bg-gradient-to-br from-blue-50 to-cyan-50 flex justify-between items-center">
                    <p className="text-gray-900 font-bold text-lg">Final Total</p>
                    <p className="text-2xl md:text-3xl font-black bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                      {totalPrice.toLocaleString("en-IN", {
                        maximumFractionDigits: 0,
                        style: "currency",
                        currency: "INR",
                      })}
                    </p>
                  </div>
                </div>

                {/* Checkout Button */}
                <div className="p-4 md:p-6">
                  <button
                    onClick={handleCheckout}
                    disabled={isLoading || cartAllProduct.length === 0}
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 px-4 rounded-lg uppercase tracking-wider text-sm transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 active:translate-y-0 active:shadow-md disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:shadow-lg disabled:hover:-translate-y-0 flex items-center justify-center gap-3 relative overflow-hidden group"
                  >
                    {isLoading ? (
                      <>
                        <svg
                          className="w-5 h-5 animate-spin"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        <span>Processing...</span>
                      </>
                    ) : (
                      <>
                        <span className="text-lg">🛒</span>
                        <span>Proceed to Checkout</span>
                        <span className="ml-auto">→</span>
                      </>
                    )}
                  </button>
                  <p className="text-xs text-gray-500 text-center mt-3">
                    Secure payment powered by Stripe
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Empty Cart */
          <div className="text-center py-20">
            <div className="mb-6 text-6xl">🛒</div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Your Cart is Empty
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
              Looks like you haven't added any products yet. Start shopping to fill your cart!
            </p>
            <a
              href="/"
              className="inline-block bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 px-8 rounded-lg uppercase tracking-wider text-sm transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              Continue Shopping
            </a>
          </div>
        )}
      </div>

      {/* Animations */}
      <style>{`
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-slide-up {
          animation: slide-up 0.5s ease-out forwards;
          opacity: 0;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-slide-up {
            animation: none;
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default Cart;
