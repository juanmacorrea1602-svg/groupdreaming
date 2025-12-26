export type GroupStatus = 'Abierto' | 'Pendiente' | 'Activo' | 'Cerrado';

export type Group = {
  id: string;
  capital: number;
  term: number; // in months
  status: GroupStatus;
  statusDate: string; // DD/MM/AAAA
  members: number;
  totalMembers: number;
  averageFee: number;
};

export type UserPlan = {
  orderId: string;
  groupId: string;
  userId: string;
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

export type User = {
    id: string;
    name: string;
    avatarUrl: string;
    reliabilityScore: number;
    scoringFactors: string;
    platformAgeDays: number;
    successfulOperations: number;
    onTimePaymentsPercentage: number;
};
