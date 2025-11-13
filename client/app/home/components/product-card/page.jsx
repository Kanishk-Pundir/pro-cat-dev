"use client";
import React from "react";
import Bton from "../buttons/page";

export default function ProCard({image,title,description}){
    return(
        <div className="card h-80 w-80 bg-neutral-900 rounded-md shadow-sm">
            <figure>
                <img 
                  src = {image}
                  alt = "loading"
                  className = "h-32 w-full object-cover rounded-t-md"
                  />
            </figure>
            <div className = "card-body">
                <h2 className="card-title">{title}</h2>
                <p>{description}</p>
                <div className = "flex gap-10 mt-30 px-10">
                    <Bton
                      title="Buy"
                      border="border-purple-500"
                      color = "bg-purple-400"
                      act="/payments"
                    />
                    <Bton 
                    title = "Add to Cart"
                    border="border-pink-400"
                    color = "bg-pink-300"
                    //act="link to carts page"
                    />
                </div>
            </div>
            
        </div>
    );
}