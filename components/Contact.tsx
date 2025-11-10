
import React from 'react';
import SectionWrapper from './SectionWrapper';
import { MailIcon } from './Icons';

const Contact: React.FC = () => {
  return (
    <SectionWrapper id="contact" title="Get In Touch">
      <div className="text-center max-w-2xl mx-auto">
        <p className="text-lg text-gray-300 mb-8">
          I'm currently open to new opportunities and collaborations. Whether you have a question or just want to say hi, feel free to reach out. I'll do my best to get back to you!
        </p>
        <a
          href="mailto:johndoe@example.com"
          className="inline-flex items-center gap-3 bg-cyan-500 text-white font-bold py-3 px-8 rounded-full hover:bg-cyan-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          <MailIcon className="w-6 h-6" />
          <span>Say Hello</span>
        </a>
      </div>
    </SectionWrapper>
  );
};

export default Contact;
