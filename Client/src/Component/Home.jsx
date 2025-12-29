import productList from "./data";
import toast, { Toaster } from "react-hot-toast";

// eslint-disable-next-line react/prop-types
const Home = ({ setProductId }) => {
  const handleAddToCart = (id) => {
    setProductId(id);
    toast.success("Product Added Successfully !", {
      position: "top-right",
      duration: 3000,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 py-12 px-4 md:px-8">
      <Toaster />
      
      {/* Header Section */}
      <div className="text-center mb-16 animate-fade-in-down">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-3 bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
          Our Collection
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto font-medium">
          Discover amazing products at great prices
        </p>
      </div>

      {/* Products Grid Container */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {productList?.map((product, index) => {
            return (
              <div
                key={product?.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 animate-slide-up border border-gray-100 hover:border-blue-300 flex flex-col h-full"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Top gradient line on hover */}
                <div className="h-1 bg-gradient-to-r from-blue-500 to-cyan-500 w-0 group-hover:w-full transition-all duration-300"></div>

                {/* Product Image Container */}
                <div className="relative w-full aspect-square bg-gradient-to-br from-gray-100 to-gray-50 flex items-center justify-center overflow-hidden">
                  <img
                    src={product?.img}
                    alt={product?.model}
                    className="w-full h-full object-contain p-6 group-hover:scale-110 group-hover:rotate-2 transition-transform duration-300 filter group-hover:brightness-110"
                  />
                  {/* Overlay glow on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-blue-500/0 group-hover:from-blue-500/10 group-hover:to-blue-500/5 transition-all duration-300"></div>
                </div>

                {/* Product Details Section */}
                <div className="flex flex-col flex-1 p-5 md:p-6">
                  {/* Brand & Model */}
                  <div className="flex justify-between items-start gap-3 pb-4 border-b border-gray-200 mb-4">
                    <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                      {product?.brand}
                    </span>
                    <span className="text-xs font-bold text-gray-900 text-right max-w-[140px] break-words">
                      {product?.model}
                    </span>
                  </div>

                  {/* Price Section */}
                  <div className="flex items-baseline gap-1 mb-3">
                    <span className="text-lg md:text-xl font-black text-orange-500">
                      ₹
                    </span>
                    <span className="text-2xl md:text-3xl font-black text-gray-900 leading-none">
                      {product?.price}
                    </span>
                  </div>

                  {/* Storage Info */}
                  <p className="text-sm text-gray-600 pb-4 border-t border-gray-200 pt-3 mb-auto font-medium">
                    {product?.space}
                  </p>

                  {/* Add to Cart Button */}
                  <button
                    onClick={() => handleAddToCart(product?.id)}
                    className="w-full mt-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 px-4 rounded-lg uppercase tracking-wider text-sm transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 active:translate-y-0 active:shadow-md flex items-center justify-center gap-2 group/btn overflow-hidden relative"
                  >
                    <span className="text-lg group-hover/btn:scale-125 group-hover/btn:rotate-12 transition-transform duration-300 inline-block">
                      🛒
                    </span>
                    <span className="relative z-10">Add to Cart</span>
                    {/* Ripple effect background */}
                    <div className="absolute inset-0 bg-white opacity-0 group-hover/btn:opacity-20 transition-opacity duration-300"></div>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Custom animations in style tag */}
      <style>{`
        @keyframes fade-in-down {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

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

        .animate-fade-in-down {
          animation: fade-in-down 0.6s ease-out;
        }

        .animate-slide-up {
          animation: slide-up 0.5s ease-out forwards;
          opacity: 0;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-fade-in-down,
          .animate-slide-up {
            animation: none;
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;
