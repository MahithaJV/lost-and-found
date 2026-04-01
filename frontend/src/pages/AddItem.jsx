import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../api/axios';
import { ImagePlus, AlertCircle } from 'lucide-react';

const AddItem = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Electronics',
    type: 'lost',
    location: '',
    date: new Date().toISOString().split('T')[0]
  });
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError('');
      
      const submitData = new FormData();
      Object.keys(formData).forEach(key => {
        submitData.append(key, formData[key]);
      });
      
      if (image) {
        submitData.append('image', image);
      }

      await api.post('/items', submitData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Error creating report. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Report an Item</h1>
        <p className="text-slate-600">Provide details to help the community find or return the item.</p>
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-xl shadow-brand-100 border border-slate-100">
        {error && (
          <div className="bg-red-50 p-4 rounded-xl flex items-start gap-3 mb-6 text-red-600 border border-red-100">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setFormData({...formData, type: 'lost'})}
              className={`flex-1 py-3 text-center rounded-lg font-bold text-sm transition-all ${formData.type === 'lost' ? 'bg-white text-red-500 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              I Lost Something
            </button>
            <button
              type="button"
              onClick={() => setFormData({...formData, type: 'found'})}
              className={`flex-1 py-3 text-center rounded-lg font-bold text-sm transition-all ${formData.type === 'found' ? 'bg-white text-emerald-500 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              I Found Something
            </button>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700">Item Title</label>
            <input
              type="text"
              name="title"
              required
              className="input-field"
              placeholder="e.g. Blue North Face Backpack"
              value={formData.title}
              onChange={handleInputChange}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-slate-700">Category</label>
              <select name="category" className="input-field" value={formData.category} onChange={handleInputChange}>
                <option>Electronics</option>
                <option>Keys</option>
                <option>Wallet/Bag</option>
                <option>Clothing</option>
                <option>Documents</option>
                <option>Pets</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700">Date {formData.type === 'lost' ? 'Lost' : 'Found'}</label>
              <input type="date" name="date" className="input-field" value={formData.date} onChange={handleInputChange} />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700">Location description</label>
            <input
              type="text"
              name="location"
              className="input-field"
              placeholder="e.g. Near Library, Main Street Park"
              value={formData.location}
              onChange={handleInputChange}
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700">Description</label>
            <textarea
              name="description"
              required
              rows="4"
              className="input-field resize-none"
              placeholder="Provide any distinguishing features, brand name, color, etc."
              value={formData.description}
              onChange={handleInputChange}
            ></textarea>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Image</label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-xl hover:bg-slate-50 transition-colors cursor-pointer relative">
              <input
                type="file"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                accept="image/*"
                onChange={handleImageChange}
              />
              <div className="space-y-1 text-center">
                {imagePreview ? (
                  <img src={imagePreview} alt="Preview" className="mx-auto h-32 object-contain rounded-lg" />
                ) : (
                  <ImagePlus className="mx-auto h-12 w-12 text-slate-400" />
                )}
                <div className="flex text-sm text-slate-600 justify-center">
                  <span className="font-semibold text-brand-600 hover:text-brand-500">
                    Upload a file
                  </span>
                  <p className="pl-1">or drag and drop</p>
                </div>
                <p className="text-xs text-slate-500">PNG, JPG, GIF up to 5MB</p>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary py-4 text-lg font-bold"
          >
            {loading ? 'Submitting...' : `Submit ${formData.type === 'lost' ? 'Lost' : 'Found'} Report`}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddItem;
