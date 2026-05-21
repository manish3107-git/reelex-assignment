import CouponSection from "./CouponSection";

const OrderSummary = () => {
  return (
    <div className="w-full lg:w-[380px]">

      <div className="bg-white rounded-2xl border border-gray-200 p-6">

        <h2 className="text-2xl font-bold text-[#1E293B]">
          Order Summary
        </h2>

        <div className="border border-gray-200 rounded-2xl p-5 mt-5">

          <div className="flex justify-between">

            <div>

              <h1 className="text-4xl font-bold">
                ₹4,999
              </h1>

              <p className="text-gray-500 text-sm">
                /month
              </p>

            </div>

            <div className="text-right">

              <p className="text-xs text-[#2F80ED]">
                SELECTED PLAN
              </p>

              <h3 className="font-bold">
                Startup
              </h3>

            </div>

          </div>

          <p className="text-xs text-gray-400 mt-2">
            Includes 5,000 credits/mo.
          </p>

        </div>

        <button className="w-full border border-[#2F80ED] text-[#2F80ED] rounded-full h-11 mt-4 font-medium">
          Upgrade to Growth Plan
        </button>

        <div className="border border-gray-200 rounded-2xl p-4 mt-5 flex justify-between items-center">

          <div>

            <h4 className="font-semibold">
              Wallet Balance
            </h4>

            <p className="text-sm text-gray-400">
              ₹500.00 available
            </p>

          </div>

          <button className="text-[#2F80ED] font-medium">
            Apply
          </button>

        </div>

        <div className="mt-5">
          <CouponSection />
        </div>

        <div className="space-y-3 mt-6">

          <div className="flex justify-between text-sm">

            <span className="text-gray-500">
              Subtotal
            </span>

            <span className="font-medium">
              ₹14,999.00
            </span>

          </div>

          <div className="flex justify-between text-sm">

            <span className="text-gray-500">
              Tax (18% GST)
            </span>

            <span className="font-medium">
              ₹1,079.64
            </span>

          </div>

          <hr />

          <div className="flex justify-between items-center">

            <h3 className="font-bold text-lg">
              Total due today
            </h3>

            <h1 className="text-3xl font-bold text-[#2F80ED]">
              16,078.64
            </h1>

          </div>

        </div>

        <button className="w-full bg-[#2F80ED] text-white h-12 rounded-xl mt-6 font-semibold">
          Proceed to Payment
        </button>

      </div>

    </div>
  );
};

export default OrderSummary;