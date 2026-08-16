import { useState, useEffect } from 'react';
import { projectsAPI, handleApiError } from '../services/api';
import { toast } from 'react-hot-toast';

const useProjects = (initialParams = {}) => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    pages: 1,
    count: 0,
  });

  const fetchProjects = async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const mergedParams = { ...initialParams, ...params };
      const { data } = await projectsAPI.getAll(mergedParams);
      setProjects(data.projects);
      setPagination({
        page: data.page,
        pages: data.pages,
        count: data.count,
      });
    } catch (err) {
      setError(handleApiError(err));
      toast.error('Failed to load projects');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return { projects, loading, error, pagination, fetchProjects, refetch: fetchProjects };
};

const useProject = (id) => {
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProject = async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const { data } = await projectsAPI.getById(id);
      setProject(data);
    } catch (err) {
      setError(handleApiError(err));
      toast.error('Failed to load project');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProject();
  }, [id]);

  return { project, loading, error, refetch: fetchProject };
};

const useProjectStats = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchStats = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await projectsAPI.getStats();
      setStats(data);
    } catch (err) {
      setError(handleApiError(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return { stats, loading, refetch: fetchStats };
};

export { useProjects, useProject, useProjectStats };
