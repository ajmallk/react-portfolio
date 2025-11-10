
import React from 'react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './Icons';

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20">
      <div className="text-center">
        <img
          src="https://picsum.photos/seed/portfolio/200/200"
          alt="John Doe"
          className="w-48 h-48 rounded-full mx-auto mb-6 border-4 border-cyan-400 shadow-lg"
        />
        <h1 className="text-4xl md:text-6xl font-extrabold mb-2">
          Hi, I'm <span className="text-cyan-400">John Doe</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-400 mb-6">A Passionate Frontend React Engineer</p>
        <p className="max-w-2xl mx-auto text-gray-300 mb-8">
          I build beautiful, responsive, and highly functional web applications. Turning complex problems into elegant solutions is my specialty.
        </p>
        <div className="flex justify-center space-x-6 mb-8">
          <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300">
            <GithubIcon className="w-8 h-8" />
          </a>
          <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300">
            <LinkedinIcon className="w-8 h-8" />
          </a>
          <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300">
            <TwitterIcon className="w-8 h-8" />
          </a>
        </div>
        <a
          href="#projects"
          className="inline-block bg-cyan-500 text-white font-bold py-3 px-8 rounded-full hover:bg-cyan-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          View My Work
        </a>
      </div>
    </section>
  );
};

export default Hero;
