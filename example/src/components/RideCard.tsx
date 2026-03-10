import { Ride } from '../types';
import { Star, Clock, MapPin, BadgeCheck, Car, Armchair } from 'lucide-react';

interface RideCardProps {
  ride: Ride;
}

export default function RideCard({ ride }: RideCardProps) {
  const isDriver = ride.type === 'driver_offering';

  return (
    <div data-cmp="RideCard" className="bg-card border border-border rounded-xl p-5 hover:border-primary/30 hover:shadow-custom transition-all duration-300 group cursor-pointer">
      <div className="flex flex-col md:flex-row justify-between gap-6">
        {/* Left: Route Info */}
        <div className="flex-1 space-y-6">
          <div className="relative pl-8 space-y-8">
            {/* Timeline Line */}
            <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-border rounded-full"></div>
            
            {/* From */}
            <div className="relative">
              <div className="absolute left-[-21px] top-1 w-2.5 h-2.5 rounded-full border-2 border-primary bg-card" />
              <div className="flex flex-col">
                <span className="text-lg font-bold text-foreground">{ride.time}</span>
                <span className="text-muted-foreground">{ride.from}</span>
              </div>
            </div>

            {/* To */}
            <div className="relative">
              <div className="absolute left-[-21px] top-1 w-2.5 h-2.5 rounded-full border-2 border-destructive bg-card" />
              <div className="flex flex-col">
                <span className="text-lg font-bold text-foreground">--:--</span>
                <span className="text-muted-foreground">{ride.to}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 text-sm text-muted-foreground pl-8">
             <div className="flex items-center gap-1.5 bg-secondary px-2.5 py-1 rounded-md">
                <Car size={14} />
                <span>{isDriver ? '车找人' : '人找车'}</span>
             </div>
             {ride.tags.map(tag => (
               <span key={tag} className="bg-secondary px-2.5 py-1 rounded-md">{tag}</span>
             ))}
          </div>
        </div>

        {/* Right: User & Price Info */}
        <div className="flex flex-row md:flex-col justify-between items-end md:w-48 pl-4 border-l border-border/50">
          <div className="flex flex-col items-end">
            <span className="text-2xl font-bold text-primary">¥{ride.price}</span>
            <span className="text-xs text-muted-foreground">每人</span>
          </div>

          <div className="flex flex-col items-end gap-2 mt-4">
            <div className="flex items-center gap-2">
              <div className="flex flex-col items-end">
                <span className="font-medium text-sm text-foreground">{ride.user.name}</span>
                <div className="flex items-center gap-1">
                  <Star size={12} className="fill-yellow-400 text-yellow-400" />
                  <span className="text-xs font-medium text-foreground">{ride.user.rating}</span>
                </div>
              </div>
              <div className="relative">
                <img 
                  src={ride.user.avatar} 
                  alt={ride.user.name} 
                  className="w-10 h-10 rounded-full object-cover border-2 border-secondary"
                />
                {ride.user.isVerified && (
                  <div className="absolute -bottom-1 -right-1 bg-primary text-white rounded-full p-0.5">
                    <BadgeCheck size={12} />
                  </div>
                )}
              </div>
            </div>
            
            {ride.seats > 0 && (
               <div className="flex items-center gap-1 text-xs font-medium text-muted-foreground bg-secondary px-2 py-1 rounded-full mt-2">
                 <Armchair size={12} />
                 <span>剩余 {ride.availableSeats} 座</span>
               </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}