import { assets } from "@/assets/asssts";
import Image from "next/image";
import React from "react";
import LikeButton from "./LikeButton";

const Like = () => {
  return (
    <div className="h-[100vh] flex flex-col justify-center items-center">
      <div>
        <Image
          src={assets.award}
          alt="award"
          height={450}
          width={450}
          className="rounded-2xl"
        />
      </div>

      <LikeButton />
    </div>
  );
};

export default Like;
