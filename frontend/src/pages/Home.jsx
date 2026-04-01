import { useState, useEffect } from 'react';
import api from '../api/axios';
import ItemCard from '../components/ItemCard';
import { Search, AlertCircle, PackageSearch } from 'lucide-react';

const Home = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterType, setFilterType] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchItems();
  }, [filterType]);

  const fetchItems = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.get(`/items?type=${filterType}&search=${searchQuery}`);
      setItems(res.data);
    } catch (err) {
      console.error('Error fetching items', err);
      setError('Could not connect to the server. Please ensure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchItems();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Hero Header */}
      <div className="bg-brand-600 rounded-3xl p-8 sm:p-12 text-center text-white relative overflow-hidden shadow-xl">
        <div className="relative z-10">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 tracking-tight">Lost it? Found it? Return it!</h1>
          <p className="text-brand-100 text-lg sm:text-xl max-w-2xl mx-auto mb-8">
            The community platform dedicated to tracking down lost items and reuniting them with their rightful owners.
          </p>
          
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto flex gap-2">
            <div className="relative flex-grow">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search for an item..." 
                className="w-full pl-12 pr-4 py-3 rounded-xl text-slate-900 border-0 focus:ring-4 focus:ring-brand-400/50 outline-none shadow-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button type="submit" className="bg-slate-900 text-white font-bold py-3 px-6 rounded-xl hover:bg-slate-800 transition-colors shadow-sm">
              Search
            </button>
          </form>
        </div>
        
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-brand-500 blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-brand-700 blur-3xl opacity-50"></div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <h2 className="text-2xl font-bold text-slate-900">Recent Reports</h2>
        
        <div className="bg-slate-100 p-1 rounded-xl inline-flex shadow-inner">
          <button 
            onClick={() => setFilterType('')}
            className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${filterType === '' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            All Items
          </button>
          <button 
            onClick={() => setFilterType('lost')}
            className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${filterType === 'lost' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Lost
          </button>
          <button 
            onClick={() => setFilterType('found')}
            className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${filterType === 'found' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Found
          </button>
        </div>
      </div>

      {/* Items Grid */}
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="w-10 h-10 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin"></div>
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-12 text-center">
          <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-red-900 mb-1">Server Connection Error</h3>
          <p className="text-red-700">{error}</p>
        </div>
      ) : items.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map(item => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-12 text-center">
          <PackageSearch className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-900 mb-1">No items found</h3>
          <p className="text-slate-500">We couldn't find any items matching your criteria.</p>
        </div>
      )}
    </div>
  );
};

export default Home;
