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
    members: 120, // Corregido: Ya completo
    totalMembers: 120, // 60 cuotas * 2 adjudicaciones/mes
    averageFee: 985,
  },
  {
    id: '2025052200002',
    capital: 25000,
    term: 48,
    status: 'Pendiente',
    statusDate: '15/06/2024',
    members: 96, // Corregido: Ya completo
    totalMembers: 96, // 48 cuotas * 2 adjudicaciones/mes
    averageFee: 620,
  },
  {
    id: '2025052200003',
    capital: 100000,
    term: 120,
    status: 'Abierto',
    statusDate: '01/07/2024',
    members: 85,
    totalMembers: 240, // 120 cuotas * 2 adjudicaciones/mes
    averageFee: 998,
  },
  {
    id: '2025052200004',
    capital: 10000,
    term: 24,
    status: 'Abierto',
    statusDate: '10/07/2024',
    members: 1,
    totalMembers: 48, // 24 cuotas * 2 adjudicaciones/mes
    averageFee: 490,
  },
];

export const userPlans: UserPlan[] = [
  { orderId: 'ORD-001-A', groupId: '2025052200001', userId: 'user-1' },
  { orderId: 'ORD-002-B', groupId: '2025052200002', userId: 'user-1' },
];

export const auctionPlans: AuctionPlan[] = [
    {
        id: 'auc-1',
        plan: { orderId: 'ORD-003-C', groupId: '2025052200001', userId: 'user-2' },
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
        plan: { orderId: 'ORD-004-D', groupId: '2025052200003', userId: 'user-3' },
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
