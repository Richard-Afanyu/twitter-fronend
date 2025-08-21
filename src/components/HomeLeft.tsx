import {
  Calendar,
  ImageIcon,
  LocateFixedIcon,
  LocateIcon,
  RefreshCcw,
  SearchIcon,
  SmileIcon,
} from "lucide-react";
import Image from "next/image";
import React from "react";
import Tweets from "./Tweets";

function HomeLeft() {
  return (
    <div className="max-h-screen overflow-scroll pt-3">
      {/* top */}
      <div className="w-full flex items-center justify-between">
        <h2 className="font-bold text-gray-800 text-xl">Home</h2>
        <RefreshCcw
          size={28}
          stroke="#00ADED"
          className="cursor-pointer transition-all duration-500 ease-out hover:rotate-180 active:scale-125"
        />
      </div>
      {/* messagebox */}
      <div className="flex gap-2 w-full mt-4">
        {/* left */}
        <div>
          <Image
            src="/assets/friends/friend1.jpg"
            alt="profile image"
            width={30}
            height={30}
            className="rounded-full object-cover"
          />
        </div>
        {/* right */}
        <div className="w-full">
          <form className="flex flex-col">
            <input
              type="text"
              placeholder="What's happening?"
              className="flex-1 outline-none text-[14px] text-gray-900"
            />
            <div className="flex justify-between items-center mt-3">
              <div className="flex items-center gap-2 ">
                <ImageIcon size={18} stroke="#00ADED" />
                <SearchIcon stroke="#00ADED" size={18} />
                <SmileIcon size={18} stroke="#00ADED" />
                <Calendar size={18} stroke="#00ADED" />
                <LocateFixedIcon size={18} stroke="#00ADED" />
              </div>
              <button className="bg-twitter/50 text-white font-bold px-4 py-1 rounded-2xl">
                Share
              </button>
            </div>
          </form>
        </div>
      </div>
      {/* Tweets section */}
      <div className="mt-9">
        <Tweets />
      </div>
    </div>
  );
}

export default HomeLeft;
