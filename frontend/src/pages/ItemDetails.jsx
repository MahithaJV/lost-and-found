import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';
import { MapPin, Calendar, Tag, User, Mail, ArrowLeft, CheckCircle } from 'lucide-react';

const ItemDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [statusLoading, setStatusLoading] = useState(false);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const res = await api.get(`/items/${id}`);
        setItem(res.data);
      } catch (err) {
        console.error('Error fetching item', err);
      } finally {
        setLoading(false);
      }
    };
    fetchItem();
  }, [id]);

  const handleStatusChange = async () => {
    try {
      setStatusLoading(true);
      const newStatus = item.status === 'open' ? 'resolved' : 'open';
      const res = await api.put(`/items/${id}`, { status: newStatus });
      setItem({ ...item, status: res.data.status });
    } catch (err) {
      console.error('Failed to update status', err);
    } finally {
      setStatusLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <div className="w-12 h-12 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-slate-800">Item partially lost in the ether.</h2>
        <p className="text-slate-500 mt-2">The item you're looking for doesn't exist.</p>
        <button onClick={() => navigate('/')} className="mt-6 btn-primary">Go Back Home</button>
      </div>
    );
  }

  const isOwner = user && user.id === item.user_id;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center text-slate-500 hover:text-brand-600 font-medium mb-6 transition-colors group"
      >
        <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" /> Back to items
      </button>

      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
        <div className="flex flex-col md:flex-row">
          
          {/* Image Gallery area */}
          <div className="md:w-1/2 relative bg-slate-100">
            {item.image_url ? (
              <img 
                src={`http://localhost:5000${item.image_url}`} 
                alt={item.title} 
                className="w-full h-full object-cover min-h-[400px]"
              />
            ) : (
              <div className="w-full h-full min-h-[400px] flex items-center justify-center text-slate-400 flex-col gap-4">
                <Tag className="w-16 h-16 opacity-20" />
                <span>No image provided</span>
              </div>
            )}
            <div className={`absolute top-4 left-4 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider shadow-md backdrop-blur-md ${item.type === 'lost' ? 'bg-red-500/90 text-white' : 'bg-emerald-500/90 text-white'}`}>
              {item.type} Report
            </div>
            {item.status === 'resolved' && (
              <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center">
                <div className="bg-white/90 px-6 py-4 rounded-2xl shadow-xl text-center transform -rotate-6">
                  <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto mb-2" />
                  <span className="text-2xl font-black text-slate-900 uppercase tracking-widest">Resolved</span>
                </div>
              </div>
            )}
          </div>

          {/* Details area */}
          <div className="md:w-1/2 p-8 lg:p-10 flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <h1 className="text-3xl font-extrabold text-slate-900">{item.title}</h1>
            </div>
            
            <p className="text-slate-600 text-lg mb-8 leading-relaxed whitespace-pre-wrap">
              {item.description}
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <div className="bg-brand-100 p-2.5 rounded-xl text-brand-600">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-0.5">Location</p>
                  <p className="font-semibold text-slate-900 truncate" title={item.location}>{item.location || 'Not specified'}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <div className="bg-brand-100 p-2.5 rounded-xl text-brand-600">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-0.5">Date</p>
                  <p className="font-semibold text-slate-900">{item.date ? new Date(item.date).toLocaleDateString() : 'Not specified'}</p>
                </div>
              </div>
            </div>

            <div className="mt-auto border-t border-slate-100 pt-8">
              <h3 className="text-lg font-bold text-slate-900 mb-4 tracking-tight">Contact Reporter</h3>
              
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4 bg-white border shadow-sm border-slate-200 p-4 rounded-2xl">
                  <div className="bg-slate-100 p-3 rounded-full">
                    <User className="w-6 h-6 text-slate-600" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">{item.user_name}</p>
                    <a href={`mailto:${item.user_email}`} className="text-brand-600 hover:text-brand-700 font-medium flex items-center gap-1.5 mt-1 transition-colors">
                      <Mail className="w-4 h-4" /> {item.user_email}
                    </a>
                  </div>
                </div>

                {isOwner && (
                  <button 
                    onClick={handleStatusChange}
                    disabled={statusLoading}
                    className={`mt-2 w-full py-4 rounded-2xl font-bold text-lg shadow-sm transition-all focus:ring-4 outline-none ${
                        item.status === 'open' 
                          ? 'bg-emerald-50 text-emerald-600 border border-emerald-200 hover:bg-emerald-100 hover:border-emerald-300 focus:ring-emerald-100' 
                          : 'bg-amber-50 text-amber-600 border border-amber-200 hover:bg-amber-100 hover:border-amber-300 focus:ring-amber-100'
                    }`}
                  >
                    {statusLoading ? 'Updating...' : item.status === 'open' ? 'Mark as Resolved' : 'Reopen Request'}
                  </button>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemDetails;
