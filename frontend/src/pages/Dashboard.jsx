import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';
import ItemCard from '../components/ItemCard';
import { Ticket, Trash2 } from 'lucide-react';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  if (!user) {
    navigate('/login');
    return null;
  }

  useEffect(() => {
    fetchMyItems();
  }, []);

  const fetchMyItems = async () => {
    try {
      setLoading(true);
      const res = await api.get('/items/user/me');
      setItems(res.data);
    } catch (err) {
      console.error('Error fetching dashboard items', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, e) => {
    e.preventDefault();
    if (window.confirm('Are you sure you want to delete this report?')) {
      try {
        await api.delete(`/items/${id}`);
        setItems(items.filter(item => item.id !== id));
      } catch (err) {
        console.error('Failed to delete item', err);
        alert('Could not delete item.');
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row justify-between items-end mb-10 pb-6 border-b border-slate-200">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 mb-2">My Reports</h1>
          <p className="text-slate-600 text-lg">Manage the items you've reported lost or found.</p>
        </div>
        <button onClick={() => navigate('/add-item')} className="btn-primary mt-4 md:mt-0">
          + New Report
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="w-10 h-10 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin"></div>
        </div>
      ) : items.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map(item => (
            <div key={item.id} className="relative group">
              <ItemCard item={item} />
              <button
                onClick={(e) => handleDelete(item.id, e)}
                className="absolute top-3 right-[4.5rem] p-2 bg-white/90 backdrop-blur-md rounded-full text-red-500 shadow-sm opacity-0 group-hover:opacity-100 hover:bg-red-50 hover:scale-110 transition-all z-10"
                title="Delete Report"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-slate-50 border border-slate-200 border-dashed rounded-3xl p-16 text-center max-w-2xl mx-auto mt-10">
          <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-slate-100">
            <Ticket className="w-10 h-10 text-brand-300" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mb-3 tracking-tight">No reports yet</h3>
          <p className="text-slate-500 text-lg max-w-md mx-auto mb-8">
            You haven't submitted any lost or found items yet. Once you do, they'll show up here for you to manage.
          </p>
          <button onClick={() => navigate('/add-item')} className="btn-primary text-lg px-8 py-3 rounded-xl shadow-md">
            Create Your First Report
          </button>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
