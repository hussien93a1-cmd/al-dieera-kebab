
export interface MenuOption {
  id: string;
  name: string;
  sellingPrice: number;
  costPrice: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  image: string;
  description: string;
  options: MenuOption[];
}

export interface CartItem {
  cartEntryId: string;
  itemId: string;
  itemName: string;
  optionId: string;
  optionName: string;
  price: number;
  cost: number; // أضفنا التكلفة لحساب الأرباح في التقارير
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  totalAmount: number;
  totalCost: number;
  timestamp: number;
}

export type Category = "الكل" | "مشويات" | "مشروبات";

export interface AppState {
  items: MenuItem[];
  orders: Order[];
  isAdmin: boolean;
}
