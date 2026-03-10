export interface User {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  ridesCount: number;
  isVerified: boolean;
}

export type RideType = 'driver_offering' | 'passenger_looking';

export interface Ride {
  id: string;
  type: RideType;
  from: string;
  to: string;
  date: string;
  time: string;
  price: number;
  seats: number;
  availableSeats: number;
  description: string;
  user: User;
  car?: {
    model: string;
    color: string;
    plate: string;
  };
  tags: string[];
}