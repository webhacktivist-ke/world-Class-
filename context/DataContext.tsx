import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Destination, BlogPost, SiteConfig, Stats } from '../types';
import { INITIAL_DESTINATIONS, INITIAL_BLOG_POSTS, INITIAL_CONFIG } from '../constants';

interface DataContextType {
  destinations: Destination[];
  posts: BlogPost[];
  config: SiteConfig;
  stats: Stats;
  addDestination: (dest: Destination) => void;
  updateDestination: (dest: Destination) => void;
  deleteDestination: (id: string) => void;
  updateConfig: (config: SiteConfig) => void;
  addPost: (post: BlogPost) => void;
  deletePost: (id: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [destinations, setDestinations] = useState<Destination[]>(INITIAL_DESTINATIONS);
  const [posts, setPosts] = useState<BlogPost[]>(INITIAL_BLOG_POSTS);
  const [config, setConfig] = useState<SiteConfig>(INITIAL_CONFIG);
  const [stats, setStats] = useState<Stats>({
    totalBookings: 142,
    totalRevenue: 845000,
    siteVisits: 12500
  });

  // Load from LocalStorage on mount
  useEffect(() => {
    const savedDest = localStorage.getItem('wc_destinations');
    const savedPosts = localStorage.getItem('wc_posts');
    const savedConfig = localStorage.getItem('wc_config');

    if (savedDest) setDestinations(JSON.parse(savedDest));
    if (savedPosts) setPosts(JSON.parse(savedPosts));
    if (savedConfig) setConfig(JSON.parse(savedConfig));
  }, []);

  // Save to LocalStorage on change
  useEffect(() => {
    localStorage.setItem('wc_destinations', JSON.stringify(destinations));
  }, [destinations]);

  useEffect(() => {
    localStorage.setItem('wc_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('wc_config', JSON.stringify(config));
  }, [config]);

  const addDestination = (dest: Destination) => {
    setDestinations(prev => [...prev, dest]);
  };

  const updateDestination = (dest: Destination) => {
    setDestinations(prev => prev.map(d => d.id === dest.id ? dest : d));
  };

  const deleteDestination = (id: string) => {
    setDestinations(prev => prev.filter(d => d.id !== id));
  };

  const updateConfig = (newConfig: SiteConfig) => {
    setConfig(newConfig);
  };

  const addPost = (post: BlogPost) => {
    setPosts(prev => [...prev, post]);
  };

  const deletePost = (id: string) => {
    setPosts(prev => prev.filter(p => p.id !== id));
  };

  return (
    <DataContext.Provider value={{
      destinations,
      posts,
      config,
      stats,
      addDestination,
      updateDestination,
      deleteDestination,
      updateConfig,
      addPost,
      deletePost
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within a DataProvider');
  return context;
};
