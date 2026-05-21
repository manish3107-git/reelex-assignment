import {
  FiSearch,
  FiMenu,
} from "react-icons/fi";

import {
  FaUserCircle,
} from "react-icons/fa";

const Header = () => {
  return (
    <div className="w-full bg-[#F5F6FA] py-6 px-8">

      <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-5">

        {/* SEARCH BOX */}

        <div className="flex-1 max-w-[520px]">

          <div className="h-[56px] bg-white border-2 border-[#8BB4FF] rounded-xl flex items-center px-5 shadow-sm">

            <input
              type="text"
              placeholder="Find influencers to collaborate with"
              className="flex-1 bg-transparent outline-none text-[18px] text-gray-700 placeholder:text-gray-400"
            />

            <FiSearch className="text-[24px] text-gray-500 cursor-pointer" />

          </div>

        </div>

        {/* RIGHT BUTTONS */}

        <div className="flex items-center gap-4">

          {/* UPGRADE */}

          <button className="h-[46px] px-6 rounded-lg bg-[#E7A93B] text-white font-semibold flex items-center gap-2 shadow-sm hover:opacity-90 transition">

            ✨ Upgrade

          </button>

          {/* CREATE CAMPAIGN */}

          <button className="h-[46px] px-6 rounded-lg bg-[#2F80ED] text-white font-semibold flex items-center gap-2 shadow-sm hover:opacity-90 transition">

            + Create Campaign

          </button>

          {/* PROFILE */}

          <div className="w-[46px] h-[46px] rounded-full bg-white shadow-sm flex items-center justify-center cursor-pointer">

            <FaUserCircle className="text-[28px] text-[#8E9AAF]" />

          </div>

          {/* MENU */}

          <div className="w-[46px] h-[46px] rounded-full bg-white shadow-sm flex items-center justify-center cursor-pointer">

            <FiMenu className="text-[24px] text-gray-600" />

          </div>

        </div>

      </div>

    </div>
  );
};

export default Header;