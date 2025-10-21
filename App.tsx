import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import Starfield from './components/Starfield';

const App: React.FC = () => {
  return (
    <div className="relative bg-[#131314] text-neutral-200 antialiased">
      <Starfield />
      <div className="relative z-10 flex min-h-screen flex-col">
        <Header />
        <main className="flex flex-grow flex-col">
          <HomePage />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;