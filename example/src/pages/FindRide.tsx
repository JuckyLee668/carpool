import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import RideCard from '../components/RideCard';
import { Search, Filter, ArrowUpDown } from 'lucide-react';
import { Ride } from '../types';

// Mock Data
const MOCK_RIDES: Ride[] = [
  {
    id: '1',
    type: 'driver_offering',
    from: '北京市朝阳区大悦城',
    to: '天津市和平区滨江道',
    date: '2023-11-15',
    time: '09:30',
    price: 65,
    seats: 4,
    availableSeats: 3,
    description: '准时出发，车内整洁，不吸烟。',
    user: {
      id: 'u1',
      name: '张师傅',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
      rating: 4.9,
      ridesCount: 156,
      isVerified: true
    },
    tags: ['可带宠物', '大件行李']
  },
  {
    id: '2',
    type: 'driver_offering',
    from: '北京南站',
    to: '廊坊万达广场',
    date: '2023-11-15',
    time: '14:00',
    price: 35,
    seats: 3,
    availableSeats: 1,
    description: '经常往返京廊，老司机，安全第一。',
    user: {
      id: 'u2',
      name: '李哥',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka',
      rating: 4.8,
      ridesCount: 89,
      isVerified: true
    },
    tags: ['高速优先']
  },
  {
    id: '3',
    type: 'passenger_looking',
    from: '通州区梨园',
    to: '燕郊天洋城',
    date: '2023-11-15',
    time: '18:30',
    price: 15,
    seats: 1,
    availableSeats: 0,
    description: '寻找下班顺风车，一个人。',
    user: {
      id: 'u3',
      name: '王小姐',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sorelle',
      rating: 5.0,
      ridesCount: 12,
      isVerified: true
    },
    tags: ['需后排', '不吸烟']
  }
];

export default function FindRide() {
  const [filterType, setFilterType] = useState<'all' | 'driver' | 'passenger'>('all');

  const filteredRides = MOCK_RIDES.filter(ride => {
    if (filterType === 'all') return true;
    if (filterType === 'driver') return ride.type === 'driver_offering';
    if (filterType === 'passenger') return ride.type === 'passenger_looking';
    return true;
  });

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      {/* Search Header */}
      <div className="bg-card border-b border-border py-6 px-4 md:px-8">
        <div className="max-w-app mx-auto grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-4 relative">
             <input type="text" placeholder="出发地" className="w-full bg-secondary border-none rounded-lg py-2.5 pl-4 pr-4" defaultValue="北京" />
          </div>
          <div className="md:col-span-4 relative">
             <input type="text" placeholder="目的地" className="w-full bg-secondary border-none rounded-lg py-2.5 pl-4 pr-4" defaultValue="天津" />
          </div>
          <div className="md:col-span-2 relative">
             <input type="date" className="w-full bg-secondary border-none rounded-lg py-2.5 pl-4 pr-4" />
          </div>
          <div className="md:col-span-2">
            <button className="w-full bg-primary text-primary-foreground font-bold py-2.5 rounded-lg flex items-center justify-center gap-2">
               <Search size={18} />
               <span>搜索</span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 max-w-app w-full mx-auto px-4 md:px-8 py-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <div className="hidden lg:block space-y-6">
          <div>
            <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
              <Filter size={18} /> 筛选
            </h3>
            <div className="space-y-2">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input 
                  type="radio" 
                  name="type" 
                  checked={filterType === 'all'} 
                  onChange={() => setFilterType('all')}
                  className="text-primary focus:ring-primary"
                />
                <span className="text-sm">全部行程</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input 
                  type="radio" 
                  name="type" 
                  checked={filterType === 'driver'} 
                  onChange={() => setFilterType('driver')}
                  className="text-primary focus:ring-primary"
                />
                <span className="text-sm">车找人 (车主)</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input 
                  type="radio" 
                  name="type" 
                  checked={filterType === 'passenger'} 
                  onChange={() => setFilterType('passenger')}
                  className="text-primary focus:ring-primary"
                />
                <span className="text-sm">人找车 (乘客)</span>
              </label>
            </div>
          </div>
          
          <div className="pt-6 border-t border-border">
            <h3 className="font-bold text-foreground mb-4">出发时间</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
               <div className="flex items-center gap-2 bg-secondary/50 p-2 rounded cursor-pointer hover:bg-secondary">
                 <span>06:00 - 12:00</span>
               </div>
               <div className="flex items-center gap-2 bg-secondary/50 p-2 rounded cursor-pointer hover:bg-secondary">
                 <span>12:00 - 18:00</span>
               </div>
               <div className="flex items-center gap-2 bg-secondary/50 p-2 rounded cursor-pointer hover:bg-secondary">
                 <span>18:00 - 06:00 (+1)</span>
               </div>
            </div>
          </div>
        </div>

        {/* Results List */}
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-6">
             <h2 className="text-xl font-bold">{filteredRides.length} 个结果</h2>
             <div className="flex items-center text-sm text-muted-foreground gap-1 cursor-pointer hover:text-primary">
               <span>排序: 推荐</span>
               <ArrowUpDown size={14} />
             </div>
          </div>
          
          <div className="space-y-4">
            {filteredRides.map(ride => (
              <RideCard key={ride.id} ride={ride} />
            ))}
          </div>

          <div className="mt-8 text-center">
            <button className="text-primary font-medium hover:underline">加载更多行程...</button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}