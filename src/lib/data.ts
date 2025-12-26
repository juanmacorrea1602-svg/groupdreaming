import type { Group, UserPlan, AuctionPlan, User } from './definitions';

export const currentUser: User = {
    id: 'user-1',
    name: 'Juan Perez',
    avatarUrl: 'https://picsum.photos/seed/100/100/100',
    reliabilityScore: 85,
    scoringFactors: 'Largo historial de pagos puntuales y múltiples operaciones exitosas.',
    platformAgeDays: 730,
    successfulOperations: 12,
    onTimePaymentsPercentage: 98,
};

export const users: User[] = [
    currentUser,
    {
        id: 'user-2',
        name: 'Maria Garcia',
        avatarUrl: 'https://picsum.photos/seed/102/100/100',
        reliabilityScore: 92,
        scoringFactors: 'Excelente historial de pagos y participación activa en subastas.',
        platformAgeDays: 540,
        successfulOperations: 8,
        onTimePaymentsPercentage: 100,
    },
    {
        id: 'user-3',
        name: 'Carlos Rodriguez',
        avatarUrl: 'https://picsum.photos/seed/103/100/100',
        reliabilityScore: 74,
        scoringFactors: 'Buen historial, con un pago tardío registrado.',
        platformAgeDays: 365,
        successfulOperations: 5,
        onTimePaymentsPercentage: 95,
    },
];

export const groups: Group[] = [
  {
    id: '2025052200001',
    capital: 50000,
    term: 60,
    status: 'Activo',
    statusDate: '20/05/2024',
    members: 12, 
    totalMembers: 120, 
    averageFee: 985,
  },
  {
    id: '2025052200002',
    capital: 25000,
    term: 48,
    status: 'Pendiente',
    statusDate: '15/06/2024',
    members: 80,
    totalMembers: 96,
    averageFee: 620,
  },
  {
    id: '2025052200003',
    capital: 100000,
    term: 120,
    status: 'Activo',
    statusDate: '01/07/2024',
    members: 1,
    totalMembers: 240, 
    averageFee: 998,
  },
  {
    id: '2025052200004',
    capital: 10000,
    term: 24,
    status: 'Abierto',
    statusDate: '10/07/2024',
    members: 20,
    totalMembers: 48,
    averageFee: 490,
  },
  {
    id: '2025052200005',
    capital: 75000,
    term: 84,
    status: 'Activo',
    statusDate: '01/01/2023',
    members: 84*2,
    totalMembers: 84*2,
    averageFee: 1050,
  },
  {
    id: '2025052200006',
    capital: 15000,
    term: 36,
    status: 'Cerrado',
    statusDate: '01/01/2020',
    members: 72,
    totalMembers: 72,
    averageFee: 500,
  }
];

export const userPlans: UserPlan[] = [
  { orderId: 1, groupId: '2025052200001', userId: 'user-1' },
  { orderId: 2, groupId: '2025052200002', userId: 'user-1' },
  { orderId: 3, groupId: '2025052200003', userId: 'user-1' },
  { orderId: 4, groupId: '2025052200005', userId: 'user-1' },
  { orderId: 5, groupId: '2025052200006', userId: 'user-1' },
];

export const auctionPlans: AuctionPlan[] = [
    {
        id: 'auc-1',
        plan: { orderId: 6, groupId: '2025052200001', userId: 'user-2' },
        group: groups[0],
        sellerId: 'user-2',
        minPrice: 42000,
        maxPrice: 48000,
        currentBid: 43500,
        bidders: 3,
        endDate: new Date(new Date().getTime() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
    },
    {
        id: 'auc-2',
        plan: { orderId: 7, groupId: '2025052200003', userId: 'user-3' },
        group: groups[2],
        sellerId: 'user-3',
        minPrice: 15000,
        maxPrice: 18000,
        currentBid: 15000,
        bidders: 0,
        endDate: new Date(new Date().getTime() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
    }
];

// Helper functions to get data
export const getMyGroups = () => {
  const myPlanGroupIds = userPlans.filter(p => p.userId === currentUser.id).map(p => p.groupId);
  return groups.filter(g => myPlanGroupIds.includes(g.id));
};

export const getOpenGroups = () => {
  return groups.filter(g => g.status === 'Abierto');
};

export const getGroupById = (id: string) => {
    return groups.find(g => g.id === id);
}

export const getPlanDetails = (groupId: string) => {
    return userPlans.find(p => p.groupId === groupId && p.userId === currentUser.id);
}
