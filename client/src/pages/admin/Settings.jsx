import { useState, useEffect } from 'react';
import api from '../../api/adminApi';
import { toast } from 'react-hot-toast';

const Settings = () => {
  const [settings, setSettings] = useState({
    email: '',
    phone: '',
    address: '',
    facebookUrl: '',
    instagramUrl: ''
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const res = await api.get('/settings');
      if (Object.keys(res.data).length > 0) {
        setSettings(prev => ({ ...prev, ...res.data }));
      }
    } catch (err) {
      toast.error('Failed to load settings');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await api.post('/settings', settings);
      toast.success('Settings updated');
    } catch (err) {
      toast.error('Update failed');
    }
  };

  if (loading) return <div className="p-8 animate-pulse text-indigo-600">Loading settings...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Site Settings</h1>
      
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 max-w-2xl">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Contact & Global Configuration</h2>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input 
                type="email"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                value={settings.email}
                onChange={e => setSettings({...settings, email: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
              <input 
                type="text"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                value={settings.phone}
                onChange={e => setSettings({...settings, phone: e.target.value})}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Physical Address</label>
            <textarea 
              rows="2"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              value={settings.address}
              onChange={e => setSettings({...settings, address: e.target.value})}
            ></textarea>
          </div>
          <div className="pt-4 border-t border-gray-100">
            <h3 className="text-sm font-semibold mb-3 text-gray-600">Social Layouts</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Facebook URL</label>
                <input 
                  type="url"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                  value={settings.facebookUrl}
                  onChange={e => setSettings({...settings, facebookUrl: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Instagram URL</label>
                <input 
                  type="url"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                  value={settings.instagramUrl}
                  onChange={e => setSettings({...settings, instagramUrl: e.target.value})}
                />
              </div>
            </div>
          </div>
          <div className="pt-4">
            <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg transition shadow-md">
              Save All Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Settings;
