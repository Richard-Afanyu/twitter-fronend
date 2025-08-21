import { Search } from "lucide-react";
import React from "react";

function HomeRight() {
  return (
    <div className="max-h-screen overflow-scroll mt-3 hidden md:inline-flex">
      {/* top */}
      <div>
        <form className="flex items-center w-full gap-3 bg-gray-100 rounded-xl py-1">
          <Search size={18} className="ml-2" />
          <input
            type="text"
            placeholder="Search Twitter"
            className="flex-1 bg-transparent text-sm"
          />
        </form>
      </div>
    </div>
  );
}

export default HomeRight;
