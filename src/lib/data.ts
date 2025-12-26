import type { Group, UserPlan, AuctionPlan, User, FeePayment } from './definitions';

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

const generatePayments = (group: Group): FeePayment[] => {
    const payments: FeePayment[] = [];
    const startDate = new Date(); // Mock start date
    if (group.status === 'Activo' && group.statusDate) {
        const parts = group.statusDate.split('/');
        startDate.setFullYear(parseInt(parts[2]), parseInt(parts[1]) - 1, parseInt(parts[0]));
    }

    for (let i = 0; i < group.term; i++) {
        const paymentDate = new Date(startDate);
        paymentDate.setMonth(startDate.getMonth() + i);

        const alicuota = group.capital / group.term;
        const gastosAdmin = alicuota * 0.10 * 1.21;
        const seguroVida = (group.capital * (1 - (i/group.term))) * 0.0009;
        const suscripcion = i < group.term * 0.25 ? ((group.capital * 0.03 * 1.21) / (group.term * 0.25)) : 0;
        
        let total = alicuota + gastosAdmin + seguroVida + suscripcion;
        
        let payment: FeePayment = {
            feeNumber: i + 1,
            date: paymentDate.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric'}),
            status: paymentDate < new Date() ? 'Pagado' : 'Pendiente',
            alicuota,
            gastosAdmin,
            seguroVida,
            suscripcion,
            total,
        };

        // Add special conditions for mock data
        if (group.id === '2025052200001' && i === 0) { // Bid on first payment
            payment.licitacion = 5000;
            payment.total += 5000;
        }
        if (group.id === '2025052200001' && i === 1) { // Late fee
            payment.mora = 150.50;
            payment.status = 'Pagado'; // Was late, but now paid
            payment.total += 150.50;
        }
        if (group.id === '2025052200001' && i > 1 && i < 5) { // Surety insurance
            payment.seguroCaucion = 250;
            payment.total += 250;
        }

        payments.push(payment);
    }
    return payments;
}


export const groups: Group[] = [
  {
    id: '2025052200001',
    capital: 50000,
    term: 60,
    status: 'Activo',
    statusDate: '20/05/2024',
    members: 60, 
    totalMembers: 120, 
    averageFee: 985,
  },
  {
    id: '2025052200002',
    capital: 25000,
    term: 48,
    status: 'Pendiente',
    statusDate: '15/06/2024',
    members: 48,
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
    members: 84, // One year of payments
    totalMembers: 168,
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

export const userPlans: UserPlan[] = groups.map((group, index) => ({
    orderId: index + 1,
    groupId: group.id,
    userId: 'user-1',
    payments: generatePayments(group)
}));


export const auctionPlans: AuctionPlan[] = [
    {
        id: 'auc-1',
        plan: { orderId: 6, groupId: '2025052200001', userId: 'user-2', payments: generatePayments(groups[0]) },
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
        plan: { orderId: 7, groupId: '2025052200003', userId: 'user-3', payments: generatePayments(groups[2]) },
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

export const getPlanDetails = (groupId: string): UserPlan | undefined => {
    return userPlans.find(p => p.groupId === groupId && p.userId === currentUser.id);
}
