import { Link } from 'react-router-dom';
import { MapPin, Calendar, Tag } from 'lucide-react';

const ItemCard = ({ item }) => {
  return (
    <Link to={`/item/${item.id}`} className="bg-white rounded-xl overflow-hidden border border-slate-200 card-hover flex flex-col h-full group">
      <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
        {item.image_url ? (
          <img 
            src={`http://localhost:5000${item.image_url}`} 
            alt={item.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-400">
            No Image
          </div>
        )}
        <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md ${item.type === 'lost' ? 'bg-red-500/90 text-white' : 'bg-emerald-500/90 text-white'}`}>
          {item.type}
        </div>
        <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md ${item.status === 'resolved' ? 'bg-slate-800/80 text-white' : 'bg-white/90 text-brand-700 shadow-sm'}`}>
          {item.status}
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-slate-900 mb-1 line-clamp-1">{item.title}</h3>
        <p className="text-sm text-slate-500 mb-4 line-clamp-2 flex-grow">{item.description}</p>
        
        <div className="space-y-2 mt-auto">
          {item.location && (
            <div className="flex items-center text-xs text-slate-600 gap-2">
              <MapPin className="w-3.5 h-3.5 text-brand-500" />
              <span className="truncate">{item.location}</span>
            </div>
          )}
          {item.date && (
            <div className="flex items-center text-xs text-slate-600 gap-2">
              <Calendar className="w-3.5 h-3.5 text-brand-500" />
              <span>{new Date(item.date).toLocaleDateString()}</span>
            </div>
          )}
          <div className="flex items-center text-xs text-slate-600 gap-2">
              <Tag className="w-3.5 h-3.5 text-brand-500" />
              <span>{item.category}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ItemCard;
