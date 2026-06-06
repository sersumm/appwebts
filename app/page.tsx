"use client";
import { useState } from "react";
import { RandomFox } from "@/components/RandomFox";

//Generate a random function between 1 and 123

const random = () => Math.floor(Math.random() * 123) + 1;

type ImageItem = { id:string, url:string}

export default function Home() {
  
  const [images, setImages] = useState<Array<ImageItem>>([
    {id: ' ', url: `https://randomfox.ca/images/${random()}.jpg`},
    {id: '', url: `https://randomfox.ca/images/${random()}.jpg`},
    {id: '', url: `https://randomfox.ca/images/${random()}.jpg`},
    {id: '', url: `https://randomfox.ca/images/${random()}.jpg`},
  ]);

  return (
    <div>
      <main>
        <h1 className="text-5xl font-bold text-blue-500">Hola, Zorrito!! </h1>
        {images.map((image, index) => (
          <div key={index} className="p-4">
            <RandomFox image={image}/>
          </div>
        ))}
        
      </main>
    </div>
  );
}
