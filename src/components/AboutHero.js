import React from 'react';

function AboutHero() {
  return (
    <div className="@container">
      <div className="@[480px]:p-4">
        <div
          className="flex min-h-[250px] flex-col gap-6 bg-cover bg-center bg-no-repeat @[480px]:gap-8 @[480px]:rounded-lg items-center justify-center p-4"
          style={{
            backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url("https://images.unsplash.com/photo-1581094794329-cdc0c0f5b7f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80")'
          }}
        >
          <div className="flex flex-col gap-2 text-center">
            <h1 className="text-white text-4xl font-black @[480px]:text-5xl">ABOUT TIRA AIRCON</h1>
            <h2 className="text-white text-sm @[480px]:text-base">
              Your trusted partner in air conditioning solutions since 2015
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutHero;