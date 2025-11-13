'use client'
import React, {useState,useEffect} from "react";
import Navbar from "./components/navbar/page";
import Bton from "./components/buttons/page";
import ProCard from "./components/product-card/page";


export default function HomePage(){
    return(
      <div data-theme="dark">
        <header>
          <Navbar/>
        </header>
        <div className = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4 gap-y-20 gap-x-10 py-40 px-20 place-items-centre">
        {Array.from({length: 12}).map((_,i) => (
          <ProCard key={i}/>
        ))}
        </div>
      </div>
    );
}
