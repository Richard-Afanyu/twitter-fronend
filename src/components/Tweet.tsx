import React from "react";
import { PostType } from "../../types";
import Image from "next/image";
import { RefreshCcw, Smile, ThumbsUp } from "lucide-react";

function Tweet({
  username,
  hashtags,
  userImage,
  time,
  likes,
  views,
  retweets,
  desc,
  postImage,
}: PostType) {
  let viewValue;
  let likesValue;
  let retweetValue;

  if (views >= 1000) {
    viewValue = `${(views / 1000).toFixed(1)}K`;
  } else if (views >= 1000000) {
    viewValue = `${(views / 1000000).toFixed(1)}M`;
  }

  if (likes >= 1000) {
    likesValue = `${(likes / 1000).toFixed(1)}K`;
  } else if (likes >= 1000000) {
    likesValue = `${(likes / 1000000).toFixed(1)}M`;
  }

  if (retweets >= 1000) {
    retweetValue = `${(retweets / 1000).toFixed(1)}K`;
  } else if (retweets >= 1000000) {
    retweetValue = `${(retweets / 1000000).toFixed(1)}M`;
  }

  return (
    <div className="mb-10">
      {/* post top */}
      <div className="flex gap-2">
        {/* top left */}
        <div>
          <Image
            src={userImage}
            alt="user profile image"
            width={30}
            height={30}
            className="rounded-full object-cover"
          />
        </div>
        {/* top right */}
        <div className="flex w-full flex-col gap-2">
          <div className="items-center">
            <span className="font-bold mr-2 md:text-[13px]">{username}</span>
            <div className="hidden md:inline-flex">
              {hashtags?.map((item) => (
                <span className="text-twitter text-[12px] pr-1">{item}</span>
              ))}
            </div>
            <span className="ml-2 text-[12px] text-gray-700">{time}</span>
          </div>
          <div className="mb-3">{desc}</div>
        </div>
      </div>
      {/* post image */}
      <div>
        {postImage && (
          <div className="relative w-full h-[350px] md:h-[400px] max-h-[370px] md:max-h-[420px] shadow-sm">
            <Image
              src={postImage}
              alt="post image"
              className="rounded-xl object-cover"
              fill
            />
          </div>
        )}
      </div>
      {/* post bottom */}
      <div className="flex justify-between items-center mt-4">
        <div className="flex items-center gap-2">
          <button>
            <Smile size={20} />
          </button>
          <span className="text-sm">{viewValue}</span>
        </div>
        <div className="flex items-center gap-2">
          <button>
            <ThumbsUp />
          </button>
          <span className="text-sm">{likesValue}</span>
        </div>
        <div className="flex items-center gap-2">
          <button>
            <RefreshCcw />
          </button>
          <span className="text-sm">{retweetValue}</span>
        </div>
      </div>
    </div>
  );
}

export default Tweet;
