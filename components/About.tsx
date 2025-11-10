
import React from 'react';
import SectionWrapper from './SectionWrapper';

const skills = [
  'React', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'Next.js', 'Node.js', 
  'GraphQL', 'REST APIs', 'Firebase', 'Git & GitHub', 'UI/UX Design', 'Figma'
];

const About: React.FC = () => {
  return (
    <SectionWrapper id="about" title="About Me">
      <div className="grid md:grid-cols-5 gap-12 items-center">
        <div className="md:col-span-2">
          <img
            src="https://picsum.photos/seed/about/400/500"
            alt="About John Doe"
            className="rounded-lg shadow-2xl w-full"
          />
        </div>
        <div className="md:col-span-3">
          <p className="text-gray-300 leading-relaxed mb-6">
            Hello! I'm John, a senior frontend engineer with a deep passion for creating delightful user experiences. With over 8 years in the field, I specialize in the React ecosystem, leveraging modern tools like TypeScript and Tailwind CSS to build robust and scalable applications.
          </p>
          <p className="text-gray-300 leading-relaxed mb-8">
            My journey in web development started with a simple "Hello World" and has since grown into a full-fledged career. I thrive on collaboration, continuous learning, and pushing the boundaries of what's possible on the web. When I'm not coding, you can find me exploring new technologies or contributing to open-source projects.
          </p>
          <h3 className="text-2xl font-bold text-cyan-400 mb-4">My Skills</h3>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="bg-gray-800 text-cyan-300 text-sm font-semibold px-4 py-2 rounded-full shadow-md"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default About;
