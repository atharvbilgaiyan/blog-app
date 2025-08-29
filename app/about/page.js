"use client";
import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: 'React Hooks Deep Dive',
    description: 'A comprehensive guide to mastering React Hooks with real-world examples.',
    image: 'https://via.placeholder.com/150',
  },
  {
    title: 'Node.js Best Practices',
    description: 'Tips and tricks for writing scalable and maintainable Node.js applications.',
    image: 'https://via.placeholder.com/150',
  },
  {
    title: 'CSS Animations 101',
    description: 'Learn how to create stunning animations using pure CSS.',
    image: 'https://via.placeholder.com/150',
  },
];

export default function AboutHero() {
  return (
    <div>
  {/* Hero Section */}
  <section className="dark:bg-gray-800 py-16 px-8 text-center">
    <h1 className="text-5xl mb-4">About Our Programming Blog</h1>
    <p className="text-2xl mb-8">
      Sharing knowledge, tutorials, and insights for developers of all levels.
    </p>
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      {/* <span className="bg-opacity-10 py-2 px-6 rounded-full font-bold tracking-wide">
        Empowering the developer community since 2020
      </span> */}
    </motion.div>
  </section>

  {/* Showcase Section */}
  <section className="py-16 px-8">
    <h2 className="text-center text-3xl mb-8">Featured Projects</h2>
    <div className="flex flex-wrap gap-8 justify-center">
      {projects.map((project, idx) => (
        <motion.div
          key={project.title}
          initial={{ opacity: 0, scale: 0.8, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.2 * idx, duration: 0.7, type: 'spring' }}
          whileHover={{ scale: 1.05, boxShadow: '0 8px 32px rgba(30,60,114,0.2)' }}
          className="dark:bg-gray-800 rounded-lg shadow-lg p-8 w-72 text-center"
        >
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-40 object-cover rounded-md mb-4"
          />
          <h3 className="text-xl mb-2">{project.title}</h3>
          <p className="text-gray-600">{project.description}</p>
        </motion.div>
      ))}
    </div>
  </section>
</div>
  );
};
