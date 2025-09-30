"use client";

import React from "react";

export default function BlogHeader() {
  return (
    <header
      className="h-64 md:h-80 bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://png.pngtree.com/thumb_back/fh260/background/20220608/pngtree-durian-unpleasant-smell-fruit-large-photo-image_8401990.jpg')",
      }}
    >
      <div className="bg-black bg-opacity-40 p-6 rounded-lg text-center">
        <h1 className="text-white text-2xl md:text-3xl font-bold">
          Latest Blogs, News and Updates!
        </h1>
      </div>
    </header>
  );
}
