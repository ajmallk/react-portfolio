
import React from 'react';
import SectionWrapper from './SectionWrapper';
import ProjectCard from './ProjectCard';

const projectData = [
  {
    title: 'E-commerce Platform',
    description: 'A full-featured e-commerce site with a modern UI, product filtering, shopping cart, and checkout process, built with Next.js and Stripe.',
    image: 'https://picsum.photos/seed/project1/500/300',
    tags: ['Next.js', 'React', 'Tailwind CSS', 'Stripe'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'AI Chat Application',
    description: 'An intelligent chat application powered by the Gemini API, featuring real-time responses and a sleek, conversational interface.',
    image: 'https://picsum.photos/seed/project2/500/300',
    tags: ['React', 'TypeScript', 'Gemini API', 'Firebase'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Data Visualization Dashboard',
    description: 'An interactive dashboard for visualizing complex data sets using D3.js and Recharts, offering dynamic charts and data exploration tools.',
    image: 'https://picsum.photos/seed/project3/500/300',
    tags: ['React', 'D3.js', 'Recharts', 'Styled Components'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Project Management Tool',
    description: 'A collaborative Kanban-style project management tool with drag-and-drop functionality, user authentication, and real-time updates.',
    image: 'https://picsum.photos/seed/project4/500/300',
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    liveUrl: '#',
    githubUrl: '#',
  },
];

const Projects: React.FC = () => {
  return (
    <SectionWrapper id="projects" title="My Projects">
      <div className="grid md:grid-cols-2 gap-8">
        {projectData.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Projects;
