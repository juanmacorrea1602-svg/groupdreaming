export type GroupStatus = 'Abierto' | 'Pendiente' | 'Activo' | 'Cerrado';

export type AdjudicationHistory = {
  month: string; // e.g., "Junio 2024"
  lotteryWinner: number; // orderId
  lotterySubstitute1: number;
  lotterySubstitute2: number;
  bidWinner: number; // orderId
  bidSubstitute: number;
};

export type Group = {
  id: string;
  capital: number;
  term: number; // in months
  status: GroupStatus;
  statusDate: string; // DD/MM/AAAA
  members: number;
  totalMembers: number;
  averageFee: number;
  adjudicationHistory?: AdjudicationHistory[];
  memberIds?: string[];
};

export type FeePayment = {
  feeNumber: number;
  date: string; // "dd/MM/yyyy"
  status: 'Pagado' | 'Pendiente' | 'Vencido';
  alicuota: number;
  gastosAdmin: number;
  seguroVida: number;
  suscripcion: number;
  licitacion?: number;
  mora?: number;
  ajuste?: { amount: number; description: string };
  total: number;
};

export type UserPlan = {
  orderId: number;
  groupId: string;
  userId: string;
  payments: FeePayment[];
  adjudicationStatus?: 'Pendiente de Garantía' | 'Adjudicado';
  adjudicationMethod?: 'Sorteo' | 'Licitación';
  adjudicationDate?: string; // "dd/MM/yyyy"
  buyerCommissionOnAdjudication?: number;
  acquiredViaAuction?: boolean;
  forcedAuction?: boolean;
  pendingSubscriptionFee?: number;
};

export type AuctionPlan = {
  id: string;
  plan: UserPlan;
  group: Group;
  sellerId: string;
  minPrice: number;
  maxPrice: number;
  currentBid: number;
  bidders: number;
  endDate: Date;
};

export type Transaction = {
  id: string;
  date: string;
  type: 'Depósito' | 'Retiro' | 'Pago de Cuota' | 'Comisión' | 'Adjudicación' | 'Seguro de Caución';
  amount: number;
  description: string;
};

export type Wallet = {
  balance: number;
  transactions: Transaction[];
  autoDebit: {
    enabled: boolean;
    paymentMethod: 'wallet' | 'bank';
  };
};

export type User = {
    id: string;
    name: string;
    avatarUrl: string;
    wallet: Wallet;
    hasDefaultedOnBid?: boolean;
    reputationScore?: number; 
};
