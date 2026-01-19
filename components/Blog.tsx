import React, { useEffect, useState } from 'react';
import { Icon } from './Icon';
import { BlogPost } from '../types';
import { getBlogPosts, getBlogPostById } from '../services/storage';

interface BlogProps {
  onNavigate: (page: string) => void;
  currentPostId?: string;
}

export const Blog: React.FC<BlogProps> = ({ onNavigate, currentPostId }) => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading for better UX
    setPosts(getBlogPosts());
    setLoading(false);
  }, []);

  // Single Post View
  if (currentPostId) {
    const post = getBlogPostById(currentPostId);
    if (!post) return <div className="pt-32 text-center text-gray-500">Post not found</div>;

    return (
      <div className="pt-32 pb-20 px-6 bg-gray-950 min-h-screen">
        <article className="max-w-3xl mx-auto">
          <button 
            onClick={() => onNavigate('blog')}
            className="flex items-center gap-2 text-brand-400 mb-8 hover:text-brand-300 transition-colors"
          >
            <Icon name="ArrowRight" className="rotate-180" size={16} /> Back to Blog
          </button>
          
          {post.image && (
            <img src={post.image} alt={post.title} className="w-full h-64 md:h-96 object-cover rounded-2xl mb-8 shadow-2xl" />
          )}
          
          <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
            <span>{post.date}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>
          
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-8 leading-tight">{post.title}</h1>
          
          <div className="prose prose-invert prose-brand prose-lg max-w-none text-gray-300" dangerouslySetInnerHTML={{ __html: post.content }} />
        </article>
      </div>
    );
  }

  // List View
  return (
    <div className="pt-32 pb-20 px-6 bg-gray-950 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Our <span className="text-brand-400">Blog</span></h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Latest news, tutorials, and insights about AI photography and restoration technology.
          </p>
        </div>

        {loading ? (
          <div className="text-center py-20 text-gray-500">Loading posts...</div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <div 
                key={post.id}
                onClick={() => onNavigate(`blog/${post.id}`)}
                className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden cursor-pointer group hover:border-brand-500/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="h-48 overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand-400 transition-colors">{post.title}</h3>
                  <p className="text-gray-400 text-sm line-clamp-3 mb-4">{post.excerpt}</p>
                  <span className="text-brand-500 text-sm font-medium flex items-center gap-1">
                    Read Article <Icon name="ArrowRight" size={14} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};