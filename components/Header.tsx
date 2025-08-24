import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl md:text-5xl font-bold inline-flex items-center justify-center">
        <span>Crypto</span>
        <span className="bg-orange-500 text-black px-2 rounded-md ml-2">Hub</span>
      </h1>
      <p className="text-gray-400 mt-2 text-lg">
        A tua crypto de meme em 4k
      </p>
    </header>
  );
};

export default Header;