import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen, FiUsers, FiTarget, FiAward } from 'react-icons/fi';

const AboutLabPage = () => {
  const features = [
    {
      icon: FiBookOpen,
      title: 'Knowledge Sharing',
      description: 'Students share their project work for future batches to learn from.',
    },
    {
      icon: FiUsers,
      title: 'Community Driven',
      description: 'Built by students, for students. A collaborative learning platform.',
    },
    {
      icon: FiTarget,
      title: 'Quality Projects',
      description: 'Every project is carefully reviewed by faculty and admin team.',
    },
    {
      icon: FiAward,
      title: 'Academic Excellence',
      description: 'Promoting innovation and practical learning in laboratory education.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <motion.section
        className="text-center mb-16"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
          About Lab Vault
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          Lab Vault is a digital repository where students can explore and share
          laboratory projects from various engineering disciplines. Our mission is
          to preserve academic knowledge and help future students learn from
          previous work.
        </p>
      </motion.section>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, staggerChildren: 0.1 }}
      >
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={feature.title}
              className="card p-8 text-center"
              whileHover={{ y: -5 }}
              transition={{ delay: 0.1 * index }}
            >
              <div
                className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-primary-400 to-secondary-500 flex items-center justify-center mb-5"
              >
                <Icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
            </motion.div>
          );
        })}
      </motion.div>

      <motion.section
        className="card p-12 mb-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h2 className="font-display text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">
          Our Mission
        </h2>
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
            Lab Vault aims to create a centralized digital library for laboratory
            projects across all engineering disciplines. We believe that sharing
            knowledge and building upon previous work is essential for academic
            growth and innovation.
          </p>
          <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
            The platform allows students to submit their projects, which are then
            reviewed by faculty and admin before being published. This ensures
            quality and accuracy of the information shared.
          </p>
        </div>
      </motion.section>

      <motion.section
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <h2 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-8">
          Contact Information
        </h2>
        <div className="max-w-2xl mx-auto space-y-4">
          <p className="text-gray-600 dark:text-gray-400">
            Have questions or suggestions? Reach out to the lab administration.
          </p>
          <p className="text-lg text-gray-900 dark:text-white">
            Email: labvault@college.edu
          </p>
          <p className="text-lg text-gray-900 dark:text-white">
            Lab Hours: Monday - Friday, 9:00 AM - 6:00 PM
          </p>
        </div>
      </motion.section>
    </div>
  );
};

export default AboutLabPage;
