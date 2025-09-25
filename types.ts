
export enum OrderStatus {
  Approved = 'A Fazer',
  InProgress = 'Em Preparo',
  Ready = 'Pronto',
}

export interface OrderItem {
  id: number;
  name: string;
  quantity: number;
  notes?: string;
}

export interface Order {
  id: string;
  customerName: string;
  status: OrderStatus;
  items: OrderItem[];
  createdAt: Date;
}
