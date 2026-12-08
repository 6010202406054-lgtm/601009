export interface MenuItem {
  id: string;
  name: string;
  category: 'drinks' | 'sweets' | 'snacks';
  price: number;
  description: string;
  image: string;
  tag?: string;
  isPopular?: boolean;
  isSpecialty?: boolean;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export type OrderStatus = 'waiting' | 'cooking' | 'ready' | 'completed';

export interface OrderTicket {
  ticketNumber: string; // e.g. "L-042"
  createdAt: number;
  items: CartItem[];
  totalPrice: number;
  customerName: string;
  diningType: 'beach_takeout' | 'deck_seat';
  notes: string;
  status: OrderStatus;
  estimatedWaitMinutes: number;
}

export interface LanternWish {
  id: string;
  text: string;
  nickname: string;
  color: string;
  createdAt: number;
}
