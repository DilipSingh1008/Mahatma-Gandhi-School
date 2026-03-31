import { useState, useEffect } from 'react';
import api from '../../api/adminApi';
import { toast } from 'react-hot-toast';
import { Plus, Trash2, X, UploadCloud } from 'lucide-react';

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [uploadFile, setUploadFile] = useState(null);
  const [uploadData, setUploadData] = useState({ title: '', category: 'general' });
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await api.get('/gallery');
      setImages(res.data);
    } catch (err) {
      toast.error('Failed to load gallery');
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setUploadFile(e.target.files[0]);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!uploadFile) return toast.error('Please select an image file');

    const formData = new FormData();
    formData.append('image', uploadFile);
    formData.append('title', uploadData.title);
    formData.append('category', uploadData.category);

    setUploading(true);
    try {
      await api.post('/gallery/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success('Image uploaded successfully');
      setIsModalOpen(false);
      setUploadFile(null);
      setUploadData({ title: '', category: 'general' });
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this image?')) {
      try {
        await api.delete(`/gallery/${id}`);
        toast.success('Image deleted');
        fetchData();
      } catch (err) {
        toast.error('Delete failed');
      }
    }
  };

  if (loading) return <div className="p-8 animate-pulse text-indigo-600">Loading gallery...</div>;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Media Gallery</h1>
        <button 
          onClick={() => setIsModalOpen(true)} 
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center shadow transition"
        >
          <UploadCloud size={18} className="mr-2" /> Upload Image
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {images.map(img => (
          <div key={img._id} className="group relative bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden aspect-square">
            <img 
              src={`http://localhost:5000${img.imageUrl}`} 
              alt={img.title || 'Gallery image'} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {/* Absolute overlay for actions */}
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all opacity-0 group-hover:opacity-100 flex flex-col justify-between p-4">
              <div className="flex justify-end">
                <button 
                  onClick={() => handleDelete(img._id)}
                  className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full shadow-lg transition transform hover:scale-110"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <div>
                <p className="text-white font-medium truncate text-sm shadow-sm">{img.title || 'Untitled'}</p>
                <p className="text-gray-300 text-xs uppercase tracking-wide">{img.category}</p>
              </div>
            </div>
          </div>
        ))}
        {images.length === 0 && (
          <div className="col-span-full p-12 text-center border-2 border-dashed border-gray-200 rounded-xl text-gray-500">
            No images uploaded yet. Create your visual gallery!
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-800">Upload Media</h2>
              <button disabled={uploading} onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600"><X size={24} /></button>
            </div>
            <form onSubmit={handleUpload} className="p-6 space-y-5">
              
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:bg-gray-50 transition cursor-pointer relative">
                 {uploadFile ? (
                   <div className="text-indigo-600 font-medium truncate">{uploadFile.name}</div>
                 ) : (
                   <div className="text-gray-500 flex flex-col items-center">
                     <UploadCloud size={32} className="text-gray-400 mb-2" />
                     <span className="text-sm">Click here to browse for an image</span>
                   </div>
                 )}
                 <input 
                   type="file" 
                   accept="image/*"
                   className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                   onChange={handleFileChange}
                 />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Image Title / Description (Optional)</label>
                <input type="text" className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" value={uploadData.title} onChange={e => setUploadData({...uploadData, title: e.target.value})} placeholder="e.g. Campus Building" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" value={uploadData.category} onChange={e => setUploadData({...uploadData, category: e.target.value})}>
                  <option value="general">General</option>
                  <option value="events">Events & Activities</option>
                  <option value="facilities">Campus Facilities</option>
                </select>
              </div>

              <div className="pt-4 flex justify-end space-x-3">
                <button type="button" disabled={uploading} onClick={() => setIsModalOpen(false)} className="px-5 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition">Cancel</button>
                <button type="submit" disabled={uploading} className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-lg transition shadow-md flex items-center">
                  {uploading ? 'Uploading...' : 'Save Upload'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
