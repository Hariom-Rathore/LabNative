import React, { useEffect, useState } from 'react';
import Hero from '../components/home/Hero';
import StatsSection from '../components/home/StatsSection';
import { projectsAPI } from '../services/api';

const HomePage = () => {
  const [stats, setStats] = useState({
    totalProjects: 0,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const projectsRes = await projectsAPI.getStats();
        setStats({
          totalProjects: projectsRes.data.totalProjects,
        });
      } catch (err) {
        console.error('Error fetching stats:', err);
      }
    };

    fetchData();
  }, []);

  return (
    <>
      <Hero stats={stats} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <StatsSection stats={stats} />
      </div>
    </>
  );
};

export default HomePage;
