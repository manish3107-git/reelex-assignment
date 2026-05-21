import { useState } from "react";

const CouponSection = () => {

  const [coupon, setCoupon] = useState("");

  return (
    <div className="border border-gray-200 rounded-2xl p-4">

      <h3 className="font-semibold text-[#1E293B]">
        Apply Coupon
      </h3>

      <div className="flex mt-4 gap-2">

        <input
          type="text"
          value={coupon}
          onChange={(e) => setCoupon(e.target.value)}
          placeholder="Enter coupon code"
          className="flex-1 border border-gray-200 rounded-xl px-4 h-11 outline-none"
        />

        <button className="bg-[#2F80ED] text-white px-5 rounded-xl">
          Apply
        </button>

      </div>

      <div className="space-y-3 mt-4">

        <div className="border border-blue-500 rounded-xl p-3 flex justify-between items-center">

          <div>
            <h4 className="font-semibold text-sm">
              WELCOME20
            </h4>

            <p className="text-xs text-gray-400">
              20% off on your first month
            </p>
          </div>

          <input type="radio" checked readOnly />

        </div>

        <div className="border border-gray-200 rounded-xl p-3 flex justify-between items-center">

          <div>
            <h4 className="font-semibold text-sm">
              ANNUAL50
            </h4>

            <p className="text-xs text-gray-400">
              50% off on annual plans
            </p>
          </div>

          <input type="radio" />

        </div>

      </div>

    </div>
  );
};

export default CouponSection;