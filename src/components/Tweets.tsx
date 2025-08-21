"use client";

import React from "react";
import { PostsData } from "@/app/data";
import { PostType } from "../../types";
import Tweet from "./Tweet";

function Tweets() {
  return (
    <div>
      {PostsData.map((post: PostType) => (
        <div key={post.id} className="w-[420px] lg:w-[500px]">
          <Tweet
            id={post.id}
            username={post.username}
            userImage={post.userImage}
            views={post.views}
            retweets={post.retweets}
            likes={post.likes}
            desc={post.desc}
            time={post.time}
            postImage={post.postImage}
            hashtags={post.hashtags}
          />
        </div>
      ))}
    </div>
  );
}

export default Tweets;
