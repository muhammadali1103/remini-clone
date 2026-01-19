
import React, { useState, useEffect } from 'react';
import { Icon } from './Icon';
import { RichTextEditor } from './RichTextEditor';
import { BlogPost, SEOSettings } from '../types';
import { getBlogPosts, saveBlogPost, deleteBlogPost, getSEOSettings, saveSEOSettings } from '../services/storage';

interface AdminPanelProps {
  onLogout: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<'blog' | 'seo'>('blog');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  return (
    <div className="min-h-screen bg-gray-950 text-white flex pt-16 md:pt-20">
      {/* Sidebar - Desktop */}
      <aside className="w-64 bg-gray-900 border-r border-gray-800 hidden md:flex flex-col fixed h-full z-20 overflow-y-auto custom-scrollbar">
        <div className="p-6 border-b border-gray-800">
          <h2 className="text-xl font-bold flex items-center gap-2 text-brand-400">
            <Icon name="Lock" size={20} /> Admin Panel
          </h2>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <button 
            onClick={() => setActiveTab('blog')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'blog' ? 'bg-brand-600 text-white' : 'text-gray-400 hover:bg-gray-800'}`}
          >
            <Icon name="FileText" size={18} /> Blog Posts
          </button>
          <button 
            onClick={() => setActiveTab('seo')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'seo' ? 'bg-brand-600 text-white' : 'text-gray-400 hover:bg-gray-800'}`}
          >
            <Icon name="Globe" size={18} /> Global SEO
          </button>
        </nav>
        <div className="p-4 border-t border-gray-800 mb-20">
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-900/20 transition-colors"
          >
            <Icon name="LogOut" size={18} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-10 md:ml-64 w-full">
        {/* Mobile Header Tabs */}
        <div className="md:hidden mb-6 space-y-4">
           <div className="flex items-center justify-between">
              <h1 className="text-xl font-bold">Dashboard</h1>
              <button onClick={onLogout} className="text-red-400 p-2"><Icon name="LogOut" size={20} /></button>
           </div>
           <div className="flex bg-gray-900 p-1 rounded-lg">
             <button 
               onClick={() => setActiveTab('blog')} 
               className={`flex-1 py-2 rounded-md text-sm font-medium ${activeTab === 'blog' ? 'bg-gray-800 text-white shadow' : 'text-gray-400'}`}
             >
               Blog
             </button>
             <button 
               onClick={() => setActiveTab('seo')} 
               className={`flex-1 py-2 rounded-md text-sm font-medium ${activeTab === 'seo' ? 'bg-gray-800 text-white shadow' : 'text-gray-400'}`}
             >
               Global SEO
             </button>
           </div>
        </div>

        {activeTab === 'blog' ? <BlogManager /> : <SEOManager />}
      </main>
    </div>
  );
};

const BlogManager: React.FC = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    setPosts(getBlogPosts());
  }, []);

  const handleEdit = (post: BlogPost) => {
    setEditingPost(post);
    setIsEditing(true);
  };

  const handleCreate = () => {
    setEditingPost({
      id: '',
      title: '',
      excerpt: '',
      image: 'https://images.unsplash.com/photo-1621609764095-649fa285bdcd?auto=format&fit=crop&q=80&w=1000',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      readTime: '5 min read',
      content: '<h2>Introduction</h2><p>Write your amazing content here...</p>',
      seoTitle: '',
      seoDescription: '',
      seoKeywords: '',
      schemaType: 'Article'
    });
    setIsEditing(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      deleteBlogPost(id);
      setPosts(getBlogPosts());
    }
  };

  const handleSave = (post: BlogPost) => {
    if (!post.id) post.id = post.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    saveBlogPost(post);
    setPosts(getBlogPosts());
    setIsEditing(false);
    setEditingPost(null);
  };

  if (isEditing && editingPost) {
    return (
      <BlogEditor 
        initialPost={editingPost} 
        onSave={handleSave} 
        onCancel={() => setIsEditing(false)} 
      />
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold">Blog Posts</h1>
          <p className="text-gray-400 text-sm mt-1">Manage your articles and SEO content.</p>
        </div>
        <button 
          onClick={handleCreate}
          className="w-full sm:w-auto bg-brand-600 hover:bg-brand-500 text-white px-6 py-3 rounded-lg flex items-center justify-center gap-2 font-bold shadow-lg shadow-brand-900/20"
        >
          <Icon name="Plus" size={18} /> Add New Post
        </button>
      </div>

      <div className="grid gap-4">
        {posts.map(post => (
          <div key={post.id} className="bg-gray-900 border border-gray-800 rounded-xl p-4 sm:p-6 flex flex-col sm:flex-row gap-6 hover:border-gray-700 transition-colors group">
            <div className="w-full sm:w-48 h-32 shrink-0 overflow-hidden rounded-lg">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                 <span className="text-xs font-mono text-brand-400 bg-brand-900/20 px-2 py-0.5 rounded border border-brand-500/20">{post.schemaType || 'Article'}</span>
                 <span className="text-xs text-gray-500">{post.date}</span>
              </div>
              <h3 className="font-bold text-xl text-white mb-2 truncate">{post.title}</h3>
              <p className="text-sm text-gray-400 line-clamp-2 mb-4">{post.excerpt}</p>
              
              <div className="flex items-center gap-2">
                 {post.seoTitle ? (
                    <span className="text-xs bg-green-900/30 text-green-400 px-2 py-1 rounded flex items-center gap-1">
                      <Icon name="Check" size={12} /> SEO Optimized
                    </span>
                 ) : (
                    <span className="text-xs bg-yellow-900/30 text-yellow-400 px-2 py-1 rounded flex items-center gap-1">
                      <Icon name="AlertCircle" size={12} /> SEO Pending
                    </span>
                 )}
              </div>
            </div>
            <div className="flex sm:flex-col gap-2 border-t sm:border-t-0 sm:border-l border-gray-800 pt-4 sm:pt-0 sm:pl-6 justify-end">
              <button 
                onClick={() => handleEdit(post)}
                className="flex-1 sm:flex-none p-2 text-blue-400 hover:bg-blue-900/20 rounded-lg transition-colors flex items-center justify-center gap-2"
                title="Edit"
              >
                <Icon name="Edit" size={18} /> <span className="sm:hidden">Edit</span>
              </button>
              <button 
                onClick={() => handleDelete(post.id)}
                className="flex-1 sm:flex-none p-2 text-red-400 hover:bg-red-900/20 rounded-lg transition-colors flex items-center justify-center gap-2"
                title="Delete"
              >
                <Icon name="Trash2" size={18} /> <span className="sm:hidden">Delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const BlogEditor: React.FC<{ 
  initialPost: BlogPost; 
  onSave: (post: BlogPost) => void; 
  onCancel: () => void; 
}> = ({ initialPost, onSave, onCancel }) => {
  const [post, setPost] = useState(initialPost);
  const [editorTab, setEditorTab] = useState<'content' | 'seo'>('content');

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-300">
      {/* Header Actions */}
      <div className="sticky top-0 z-30 bg-gray-950/80 backdrop-blur-md py-4 border-b border-gray-800 mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
           <h2 className="text-xl md:text-2xl font-bold">{post.id ? 'Edit Post' : 'New Post'}</h2>
           <div className="flex bg-gray-900 rounded-lg p-1">
              <button 
                onClick={() => setEditorTab('content')}
                className={`px-3 py-1 text-sm rounded-md transition-all ${editorTab === 'content' ? 'bg-gray-800 text-white shadow' : 'text-gray-400'}`}
              >
                Content
              </button>
              <button 
                onClick={() => setEditorTab('seo')}
                className={`px-3 py-1 text-sm rounded-md transition-all ${editorTab === 'seo' ? 'bg-gray-800 text-white shadow' : 'text-gray-400'}`}
              >
                RankMath SEO
              </button>
           </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={onCancel} className="px-3 md:px-4 py-2 text-gray-400 hover:text-white text-sm">Cancel</button>
          <button onClick={() => onSave(post)} className="px-4 md:px-6 py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-lg font-medium flex items-center gap-2 text-sm shadow-lg shadow-brand-500/20">
            <Icon name="Save" size={16} /> Save
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-6">
          {editorTab === 'content' ? (
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-6">
               <div>
                  <label className="block text-sm font-medium mb-1 text-brand-400">Article Title (H1)</label>
                  <input 
                    value={post.title}
                    onChange={e => setPost({...post, title: e.target.value})}
                    className="w-full bg-gray-950 border border-gray-800 rounded-lg p-4 text-lg font-bold focus:border-brand-500 outline-none"
                    placeholder="Enter an engaging title..."
                  />
               </div>
               
               <RichTextEditor 
                 label="Main Content"
                 value={post.content}
                 onChange={(val) => setPost({...post, content: val})}
               />
            </div>
          ) : (
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-6">
               <div className="flex items-center gap-2 mb-4 border-b border-gray-800 pb-4">
                 <Icon name="LayoutDashboard" className="text-brand-500" />
                 <h3 className="font-bold text-lg">Search Engine Optimization</h3>
               </div>

               {/* SERP Preview */}
               <div className="bg-white rounded-lg p-4 mb-6">
                  <h4 className="text-gray-500 text-xs font-bold uppercase mb-2">Google Preview</h4>
                  <div className="max-w-[600px]">
                     <div className="flex items-center gap-2 mb-1">
                        <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center">
                          <img src="/favicon.ico" className="w-4 h-4" alt="" onError={(e) => e.currentTarget.style.display = 'none'} />
                        </div>
                        <div className="text-sm text-gray-800">remini-x.web.app › blog › {post.id || 'url-slug'}</div>
                     </div>
                     <div className="text-[#1a0dab] text-xl font-medium cursor-pointer hover:underline mb-1 line-clamp-1">
                        {post.seoTitle || post.title}
                     </div>
                     <div className="text-[#4d5156] text-sm line-clamp-2">
                        {post.seoDescription || post.excerpt}
                     </div>
                  </div>
               </div>

               <div className="space-y-4">
                 <div>
                    <label className="block text-sm font-medium mb-1">SEO Title</label>
                    <div className="relative">
                      <input 
                        value={post.seoTitle || ''}
                        onChange={e => setPost({...post, seoTitle: e.target.value})}
                        placeholder={post.title}
                        className="w-full bg-gray-950 border border-gray-800 rounded-lg p-3 focus:border-brand-500 outline-none pr-16"
                      />
                      <span className={`absolute right-3 top-3 text-xs ${(post.seoTitle?.length || 0) > 60 ? 'text-red-400' : 'text-green-400'}`}>
                        {post.seoTitle?.length || 0}/60
                      </span>
                    </div>
                 </div>

                 <div>
                    <label className="block text-sm font-medium mb-1">Meta Description</label>
                    <div className="relative">
                      <textarea 
                        value={post.seoDescription || ''}
                        onChange={e => setPost({...post, seoDescription: e.target.value})}
                        placeholder={post.excerpt}
                        rows={3}
                        className="w-full bg-gray-950 border border-gray-800 rounded-lg p-3 focus:border-brand-500 outline-none"
                      />
                      <span className={`absolute right-3 bottom-3 text-xs ${(post.seoDescription?.length || 0) > 160 ? 'text-red-400' : 'text-green-400'}`}>
                        {post.seoDescription?.length || 0}/160
                      </span>
                    </div>
                 </div>

                 <div>
                    <label className="block text-sm font-medium mb-1">Canonical URL</label>
                    <input 
                      value={post.canonicalUrl || ''}
                      onChange={e => setPost({...post, canonicalUrl: e.target.value})}
                      placeholder="https://remini-x.web.app/blog/..."
                      className="w-full bg-gray-950 border border-gray-800 rounded-lg p-3 focus:border-brand-500 outline-none text-gray-400"
                    />
                 </div>
               </div>
            </div>
          )}
        </div>

        {/* Sidebar Settings */}
        <div className="space-y-6">
           <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-4">
              <h3 className="font-bold text-sm text-gray-400 uppercase">Publishing</h3>
              
              <div>
                <label className="block text-sm font-medium mb-1">URL Slug</label>
                <input 
                  value={post.id}
                  onChange={e => setPost({...post, id: e.target.value})}
                  className="w-full bg-gray-950 border border-gray-800 rounded-lg p-2 text-sm text-gray-300"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-sm font-medium mb-1">Date</label>
                  <input 
                    value={post.date}
                    onChange={e => setPost({...post, date: e.target.value})}
                    className="w-full bg-gray-950 border border-gray-800 rounded-lg p-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Read Time</label>
                  <input 
                    value={post.readTime}
                    onChange={e => setPost({...post, readTime: e.target.value})}
                    className="w-full bg-gray-950 border border-gray-800 rounded-lg p-2 text-sm"
                  />
                </div>
              </div>
           </div>

           <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-4">
              <h3 className="font-bold text-sm text-gray-400 uppercase">Featured Image</h3>
              <input 
                value={post.image}
                onChange={e => setPost({...post, image: e.target.value})}
                className="w-full bg-gray-950 border border-gray-800 rounded-lg p-2 text-sm mb-2"
                placeholder="https://..."
              />
              {post.image && (
                <div className="aspect-video rounded-lg overflow-hidden border border-gray-800">
                   <img src={post.image} className="w-full h-full object-cover" alt="Preview" />
                </div>
              )}
           </div>

           <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-4">
              <h3 className="font-bold text-sm text-gray-400 uppercase">Schema Markup</h3>
              <select 
                value={post.schemaType || 'Article'}
                onChange={e => setPost({...post, schemaType: e.target.value as any})}
                className="w-full bg-gray-950 border border-gray-800 rounded-lg p-2 text-sm outline-none"
              >
                <option value="Article">Article (Standard)</option>
                <option value="TechArticle">TechArticle (Software)</option>
                <option value="HowTo">HowTo (Tutorials)</option>
              </select>
              <p className="text-xs text-gray-500">
                Helps Google understand the context of your content for rich snippets.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
};

const SEOManager: React.FC = () => {
  const [settings, setSettings] = useState<SEOSettings>(getSEOSettings());
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    saveSEOSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Global SEO Settings</h1>
      
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-8 space-y-6">
        <div>
          <label className="block text-sm font-medium mb-1">Site Title</label>
          <input 
            value={settings.siteTitle}
            onChange={e => setSettings({...settings, siteTitle: e.target.value})}
            className="w-full bg-gray-950 border border-gray-800 rounded-lg p-3 focus:border-brand-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Site Description</label>
          <textarea 
            value={settings.siteDescription}
            onChange={e => setSettings({...settings, siteDescription: e.target.value})}
            rows={4}
            className="w-full bg-gray-950 border border-gray-800 rounded-lg p-3 focus:border-brand-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Global Keywords</label>
          <input 
            value={settings.siteKeywords}
            onChange={e => setSettings({...settings, siteKeywords: e.target.value})}
            className="w-full bg-gray-950 border border-gray-800 rounded-lg p-3 focus:border-brand-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Google Site Verification Code</label>
          <input 
            value={settings.googleSiteVerification || ''}
            onChange={e => setSettings({...settings, googleSiteVerification: e.target.value})}
            placeholder="content-string-only"
            className="w-full bg-gray-950 border border-gray-800 rounded-lg p-3 focus:border-brand-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Default OG Image URL</label>
          <input 
            value={settings.ogImage}
            onChange={e => setSettings({...settings, ogImage: e.target.value})}
            className="w-full bg-gray-950 border border-gray-800 rounded-lg p-3 focus:border-brand-500 outline-none"
          />
          {settings.ogImage && (
            <img src={settings.ogImage} alt="Preview" className="mt-2 h-32 w-auto rounded-lg border border-gray-800" />
          )}
        </div>

        <div className="pt-4 flex items-center gap-4">
          <button 
            onClick={handleSave}
            className="px-6 py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-lg font-bold transition-all"
          >
            Save Changes
          </button>
          {saved && <span className="text-green-400 flex items-center gap-1"><Icon name="Check" size={16} /> Saved!</span>}
        </div>
      </div>
    </div>
  );
};
