import {
  Bell,
  Bookmark,
  Expand,
  Home,
  List,
  LogOut,
  MessageCircle,
  MoreHorizontal,
  Twitter,
} from "lucide-react";
import React from "react";
import Link from "next/link";

function Sidebar() {
  return (
    <div className="pt-3 max-h-screen overflow-scroll">
      <div className="mb-4 flex justify-center md:justify-start">
        <Link href="/" className="">
          <Twitter fill="#00ADED" stroke="none" size={30} />
        </Link>
      </div>
      {/* links */}
      <div className="flex flex-col gap-3 ">
        <div>
          <Link
            href="/"
            className="flex py-2 lg:pl-1 justify-center md:justify-start items-center gap-2 transition-all duration-200 ease-out hover:bg-twitter hover:text-white hover:font-bold"
          >
            <Home size={20} />
            <span className="hidden md:inline-flex">Home</span>
          </Link>
        </div>
        <div>
          <Link
            href="/explore"
            className="flex py-2 lg:pl-1 justify-center md:justify-start items-center gap-2 transition-all duration-200 ease-out hover:bg-twitter hover:text-white hover:font-bold"
          >
            <Expand size={20} />
            <span className="hidden md:inline-flex">Explore</span>
          </Link>
        </div>
        <div>
          <Link
            href="/notifications"
            className="flex py-2 lg:pl-1 justify-center md:justify-start items-center gap-2 transition-all duration-200 ease-out hover:bg-twitter hover:text-white hover:font-bold"
          >
            <Bell size={20} />
            <span className="hidden md:inline-flex">Notifications</span>
          </Link>
        </div>
        <div>
          <Link
            href="/messages"
            className="flex py-2 lg:pl-1 justify-center md:justify-start items-center gap-2 transition-all duration-200 ease-out hover:bg-twitter hover:text-white hover:font-bold"
          >
            <MessageCircle size={20} />
            <span className="hidden md:inline-flex">Messages</span>
          </Link>
        </div>
        <div>
          <Link
            href="/bookmarks"
            className="flex py-2 lg:pl-1 justify-center md:justify-start items-center gap-2 transition-all duration-200 ease-out hover:bg-twitter hover:text-white hover:font-bold"
          >
            <Bookmark size={20} />
            <span className="hidden md:inline-flex">Bookmarks</span>
          </Link>
        </div>
        <div>
          <Link
            href="/lists"
            className="flex py-2 lg:pl-1 justify-center md:justify-start items-center gap-2 transition-all duration-200 ease-out hover:bg-twitter hover:text-white hover:font-bold"
          >
            <List size={20} />
            <span className="hidden md:inline-flex">Lists</span>
          </Link>
        </div>
        <div>
          <button className="flex py-2 lg:pl-1 justify-center md:justify-start hover:bg-twitter hover:font-bold hover:text-white w-full gap-2 transition-all duration-200 ease-out items-center">
            <LogOut size={20} />
            <span className="hidden md:inline-flex">Sign Out</span>
          </button>
        </div>
        <div>
          <button className="flex py-2 lg:pl-1 justify-center md:justify-start hover:bg-twitter hover:font-bold hover:text-white w-full gap-2 transition-all duration-200 ease-out items-center">
            <MoreHorizontal size={20} />
            <span className="hidden md:inline-flex">More</span>
          </button>
        </div>
        <div>
          <button className="bg-twitter text-white font-bold py-2 rounded-xl w-full">
            Tweet
          </button>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
