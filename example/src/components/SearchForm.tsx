import { useState } from 'react';
import { Search, MapPin, Calendar, Users, Car } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface SearchFormProps {
  className?: string;
  defaultMode?: 'find' | 'offer';
}

export default function SearchForm({ className = '', defaultMode = 'find' }: SearchFormProps) {
  const [mode, setMode] = useState<'find' | 'offer'>(defaultMode);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, we would pass params. For now, simply navigate to /find
    // The state management is minimal for this demo
    navigate('/find');
  };

  return (
    <div data-cmp="SearchForm" className={`bg-card rounded-2xl shadow-custom p-6 ${className}`}>
      {/* Tabs */}
      <div className="flex space-x-1 bg-secondary p-1 rounded-xl mb-6 w-fit">
        <button
          onClick={() => setMode('find')}
          className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-2 ${
            mode === 'find' 
              ? 'bg-card text-primary shadow-sm' 
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <Search size={16} />
          <span>我要找车</span>
        </button>
        <button
          onClick={() => setMode('offer')}
          className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-2 ${
            mode === 'offer' 
              ? 'bg-card text-primary shadow-sm' 
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <Car size={16} />
          <span>我是车主</span>
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-3 relative group">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
            <div className="w-2 h-2 rounded-full border-2 border-current"></div>
          </div>
          <input
            type="text"
            placeholder="出发地"
            className="w-full pl-10 pr-4 py-3.5 bg-secondary/50 rounded-xl border-transparent focus:bg-card focus:border-ring focus:ring-0 transition-all font-medium placeholder:text-muted-foreground/70"
          />
        </div>

        <div className="md:col-span-3 relative group">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-destructive transition-colors">
            <MapPin size={18} />
          </div>
          <input
            type="text"
            placeholder="目的地"
            className="w-full pl-10 pr-4 py-3.5 bg-secondary/50 rounded-xl border-transparent focus:bg-card focus:border-ring focus:ring-0 transition-all font-medium placeholder:text-muted-foreground/70"
          />
        </div>

        <div className="md:col-span-2 relative group">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
            <Calendar size={18} />
          </div>
          <input
            type="date"
            className="w-full pl-10 pr-4 py-3.5 bg-secondary/50 rounded-xl border-transparent focus:bg-card focus:border-ring focus:ring-0 transition-all font-medium text-sm"
          />
        </div>

        <div className="md:col-span-2 relative group">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
            <Users size={18} />
          </div>
          <select className="w-full pl-10 pr-4 py-3.5 bg-secondary/50 rounded-xl border-transparent focus:bg-card focus:border-ring focus:ring-0 transition-all font-medium appearance-none cursor-pointer">
            <option>1 人</option>
            <option>2 人</option>
            <option>3 人</option>
            <option>4+ 人</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <button type="submit" className="w-full h-full bg-primary text-primary-foreground font-bold py-3.5 rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-primary/25">
            {mode === 'find' ? '搜索行程' : '发布行程'}
          </button>
        </div>
      </form>
    </div>
  );
}