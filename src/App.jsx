import { useState } from "react";

function App() {
  return (
    <div className="mx-auto px-4 text-lg font-normal text-slate-600">
      <header>
        <section className="h-screen grid grid-cols-2 justify-items-center items-center">
          <div className="">
            <img className="w-48" src="./public/logo.svg" alt="logo" />
            <h1 className="text-5xl font-bold text-slate-800, tracking-tight">
              Become a fullstack developer with the world's best online bootcamp
            </h1>
            <p>
              Join the world's best and most affordable fullstack developement
              bootcamp
            </p>
            <ul className="flex flex-6">
              <li>
                <a
                  className="bg-sky-500 hover:bg-sky-700 text-white px-8 py-4 rounded-md"
                  href=""
                >
                  Get Started
                </a>
                <a href="">Learn More</a>
              </li>
              <li></li>
            </ul>
          </div>
          <div className="">
            <img className="w-3/4" src="./public/dan-laptop.png" alt="logo" />
          </div>
        </section>
      </header>
    </div>
  );
}

export default App;
