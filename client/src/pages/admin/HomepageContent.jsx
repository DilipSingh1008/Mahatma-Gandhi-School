import { useState, useEffect } from 'react';
import api from '../../api/adminApi';
import { toast } from 'react-hot-toast';

const HomepageContent = () => {
  const [heroData, setHeroData] = useState({ title: '', description: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const res = await api.get('/content/pages/home');
      const hero = res.data.find(c => c.section === 'hero');
      if (hero) {
        setHeroData({ title: hero.title, description: hero.description });
      }
    } catch (err) {
      toast.error('Failed to load content');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveHero = async (e) => {
    e.preventDefault();
    try {
      await api.post('/content/pages', {
        page: 'home',
        section: 'hero',
        title: heroData.title,
        description: heroData.description
      });
      toast.success('Hero content updated');
    } catch (err) {
      toast.error('Update failed');
    }
  };

  if (loading) return <div className="p-8 animate-pulse text-indigo-600">Loading editor...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Edit Homepage Content</h1>
      
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Hero Section</h2>
        <form onSubmit={handleSaveHero} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Hero Title</label>
            <textarea 
              rows="2"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              value={heroData.title}
              onChange={e => setHeroData({...heroData, title: e.target.value})}
              placeholder="A future-ready campus built on character, curiosity, and courage."
            ></textarea>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Hero Description</label>
            <textarea 
              rows="4"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              value={heroData.description}
              onChange={e => setHeroData({...heroData, description: e.target.value})}
              placeholder="Guided by Mahatma Gandhi's ideals..."
            ></textarea>
          </div>
          <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg transition shadow-md">
            Save Hero Section
          </button>
        </form>
      </div>

      {/* Placeholders for Pathways, Value loops, etc. to be expanded as needed */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 opacity-60">
        <h2 className="text-xl font-semibold mb-2 text-gray-700">Pathways & Values</h2>
        <p className="text-sm text-gray-500">Advanced layout editing structures will align here.</p>
      </div>
    </div>
  );
};

export default HomepageContent;
