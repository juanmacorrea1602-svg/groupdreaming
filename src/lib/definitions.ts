export type GroupStatus = 'Abierto' | 'Pendiente' | 'Activo' | 'Cerrado';

export type AdjudicationHistory = {
  month: string; // e.g., "Junio 2024"
  lotteryWinner: number; // orderId
  bidWinner: number; // orderId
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
  id: string;
  orderId: number;
  groupId: string;
  userId: string;
  payments: FeePayment[];
  adjudicationStatus?: 'Pendiente de Garantía' | 'Adjudicado';
  adjudicationMethod?: 'Sorteo' | 'Licitación';
  adjudicationDate?: string; // "dd/MM/yyyy"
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
  type: 'Depósito' | 'Retiro' | 'Pago de Cuota' | 'Comisión' | 'Adjudicación';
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

export type UserProfile = {
    id: string;
    name: string;
    email: string;
    avatarUrl: string;
    reliabilityScore: number;
    scoringFactors: string;
    platformAgeDays: number;
    successfulOperations: number;
    onTimePaymentsPercentage: number;
    wallet: Wallet;
};
