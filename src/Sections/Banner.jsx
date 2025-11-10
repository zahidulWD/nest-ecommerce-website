import React from "react";
import bannerBg from "../assets/images/banner-image.png";

const Banner = () => {
  return (
    <div
      className="container-custom min-h-[80vh] rounded-xl bg-center md:bg-right"
      style={{
        backgroundImage: `url(${bannerBg})`,
        backgroundSize: "cover",
      }}
    >
      <div className=""></div> 
      <div className="text-left px-6 lg:px-12">
        <div className="max-w-md p-4">
          <h1 className="font-quicksand mb-5 text-4xl lg:text-5xl font-bold text-[#253D4E] mt-28">
            Fresh Vegetables  Big discount
          </h1>
          <p className="mb-5 text-[#7E7E7E] leading-5">
            Save up to 50% off on your first order
          </p>
          <div className="join mt-4">
            <input className="input p-6 rounded-l-full -mr-4" placeholder="Your email address" />
            <button className="btn text-[16px] p-6 rounded-full bg-[#3BB77E] text-white relative">Subscribe</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
