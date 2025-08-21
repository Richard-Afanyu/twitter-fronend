import HomeLeft from "@/components/HomeLeft";
import HomeRight from "@/components/HomeRight";
import Image from "next/image";

export default function Home() {
  return (
    <div className="lg:grid lg:grid-cols-7 lg:gap-4">
      <div className="lg:col-span-5">
        <HomeLeft />
      </div>
      <div className="lg:col-span-2 hidden lg:inline-flex">
        <HomeRight />
      </div>
    </div>
  );
}
