import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import AnimatedSection from './AnimatedSection';
import { personalInfo } from '@/utils/constants';
import { FaGithub, FaStar, FaCodeBranch, FaUsers, FaCode, FaExternalLinkAlt } from 'react-icons/fa';

interface GitHubStats {
  publicRepos: number;
  followers: number;
  following: number;
  totalStars: number;
}

interface Repository {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
}

// Language color mapping
const languageColors: Record<string, string> = {
  TypeScript: '#3178C6',
  JavaScript: '#F7DF1E',
  Python: '#3776AB',
  Java: '#B07219',
  'C++': '#F34B7D',
  Go: '#00ADD8',
  Rust: '#DEA584',
  HTML: '#E34F26',
  CSS: '#1572B6',
  SCSS: '#CC6699',
  Vue: '#4FC08D',
  React: '#61DAFB',
};

const GitHubActivity = () => {
  const [stats, setStats] = useState<GitHubStats | null>(null);
  const [repos, setRepos] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const username = personalInfo.github.split('/').pop() || 'riajulislam17';

  useEffect(() => {
    const fetchGitHubData = async () => {
      try {
        setLoading(true);

        // Fetch user data
        const userResponse = await fetch(`https://api.github.com/users/${username}`);
        if (!userResponse.ok) throw new Error('Failed to fetch user data');
        const userData = await userResponse.json();

        // Fetch repositories
        const reposResponse = await fetch(
          `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`
        );
        if (!reposResponse.ok) throw new Error('Failed to fetch repositories');
        const reposData = await reposResponse.json();

        // Calculate total stars
        const totalStars = reposData.reduce(
          (acc: number, repo: Repository) => acc + repo.stargazers_count,
          0
        );

        setStats({
          publicRepos: userData.public_repos,
          followers: userData.followers,
          following: userData.following,
          totalStars,
        });

        setRepos(reposData);
        setError(null);
      } catch (err) {
        setError('Unable to load GitHub data. Please check back later.');
        console.error('GitHub API Error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchGitHubData();
  }, [username]);

  const statItems = [
    { icon: FaCode, label: 'Repositories', value: stats?.publicRepos || 0, color: '#8b5cf6' },
    { icon: FaStar, label: 'Total Stars', value: stats?.totalStars || 0, color: '#fbbf24' },
    { icon: FaUsers, label: 'Followers', value: stats?.followers || 0, color: '#3b82f6' },
    { icon: FaCodeBranch, label: 'Following', value: stats?.following || 0, color: '#10b981' },
  ];

  return (
    <section id="github" className="py-12 md:py-20 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/3 left-0 w-48 h-48 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-0 w-48 h-48 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-violet-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimatedSection>
          <div className="text-center mb-8 md:mb-16">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-purple-400 font-semibold text-base md:text-lg"
            >
              Open Source
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-2"
            >
              GitHub Activity
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-gray-400 mt-3 md:mt-4 max-w-2xl mx-auto text-sm sm:text-base"
            >
              My contributions to open source and personal projects
            </motion.p>
          </div>
        </AnimatedSection>

        {loading ? (
          // Loading State
          <div className="flex justify-center items-center py-16">
            <motion.div
              className="w-12 h-12 border-4 border-purple-500/30 border-t-purple-500 rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            />
          </div>
        ) : error ? (
          // Error State
          <AnimatedSection>
            <div className="text-center py-12 glass-effect rounded-xl p-6 sm:p-8">
              <FaGithub className="text-4xl sm:text-5xl text-gray-500 mx-auto mb-4" />
              <p className="text-gray-400">{error}</p>
              <motion.a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 px-6 py-3 bg-gradient-to-r from-purple-600 to-violet-600 rounded-full text-white font-medium"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaGithub /> Visit GitHub Profile
              </motion.a>
            </div>
          </AnimatedSection>
        ) : (
          <>
            {/* GitHub Stats */}
            <AnimatedSection delay={0.2}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-8 md:mb-12">
                {statItems.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.05, y: -5 }}
                      className="glass-effect p-4 sm:p-6 rounded-xl text-center"
                    >
                      <motion.div
                        className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-2 sm:mb-3 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${item.color}20` }}
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                      >
                        <Icon className="text-lg sm:text-xl" style={{ color: item.color }} />
                      </motion.div>
                      <motion.p
                        className="text-2xl sm:text-3xl font-bold text-white mb-1"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + 0.2, type: 'spring' }}
                      >
                        {item.value}
                      </motion.p>
                      <p className="text-gray-400 text-xs sm:text-sm">{item.label}</p>
                    </motion.div>
                  );
                })}
              </div>
            </AnimatedSection>

            {/* Recent Repositories */}
            <AnimatedSection delay={0.3}>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6 text-center">
                Recent Repositories
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {repos.map((repo, index) => (
                  <motion.a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02, y: -5 }}
                    className="glass-effect p-4 sm:p-6 rounded-xl group cursor-pointer block"
                  >
                    <div className="flex items-start justify-between mb-2 sm:mb-3">
                      <div className="flex items-center gap-2">
                        <FaGithub className="text-gray-400 text-base sm:text-lg" />
                        <h4 className="text-white font-semibold text-sm sm:text-base truncate max-w-[150px] sm:max-w-[200px]">
                          {repo.name}
                        </h4>
                      </div>
                      <FaExternalLinkAlt className="text-gray-500 text-xs opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>

                    <p className="text-gray-400 text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2 min-h-[2.5rem] sm:min-h-[3rem]">
                      {repo.description || 'No description available'}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 sm:gap-4">
                        {repo.language && (
                          <span className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-400">
                            <span
                              className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full"
                              style={{
                                backgroundColor: languageColors[repo.language] || '#6b7280',
                              }}
                            />
                            {repo.language}
                          </span>
                        )}
                        <span className="flex items-center gap-1 text-xs sm:text-sm text-gray-400">
                          <FaStar className="text-yellow-400" />
                          {repo.stargazers_count}
                        </span>
                        <span className="flex items-center gap-1 text-xs sm:text-sm text-gray-400">
                          <FaCodeBranch />
                          {repo.forks_count}
                        </span>
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </AnimatedSection>

            {/* View All Button */}
            <AnimatedSection delay={0.4}>
              <div className="text-center mt-8 sm:mt-10">
                <motion.a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-purple-600 to-violet-600 rounded-full text-white font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all text-sm sm:text-base"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FaGithub className="text-lg sm:text-xl" />
                  View All Repositories
                </motion.a>
              </div>
            </AnimatedSection>
          </>
        )}
      </div>
    </section>
  );
};

export default GitHubActivity;
