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

const createGroup = (id: string, capital: number, term: number, status: Group['status'], members: number, statusDate: string): Group => ({
  id,
  capital,
  term,
  status,
  statusDate,
  members,
  totalMembers: term * 2,
  get averageFee() { return this.capital / this.term; }
});

export const groups: Group[] = [
  createGroup('2025052200001', 50000, 60, 'Activo', 5, '20/05/2024'),
  createGroup('2025052200002', 25000, 48, 'Pendiente', 48, '15/06/2024'),
  createGroup('2025052200003', 100000, 120, 'Activo', 1, '01/07/2024'),
  createGroup('2025052200004', 10000, 24, 'Abierto', 20, '10/07/2024'),
  createGroup('2025052200005', 75000, 84, 'Activo', 12, '01/01/2023'),
  createGroup('2025052200006', 15000, 36, 'Cerrado', 72, '01/01/2020'),
  createGroup('2025052200007', 50000, 60, 'Abierto', 110, '10/07/2024'),
  createGroup('2025052200008', 50000, 84, 'Abierto', 80, '11/07/2024'),
  createGroup('2025052200009', 25000, 48, 'Abierto', 5, '12/07/2024'),
  createGroup('2025052200010', 10000, 36, 'Abierto', 30, '13/07/2024'),
  createGroup('2025052200011', 10000, 24, 'Abierto', 40, '14/07/2024'),
  createGroup('2025052200012', 75000, 84, 'Abierto', 150, '15/07/2024'),
  createGroup('2025052200013', 15000, 36, 'Activo', 72, '01/02/2022'),
  createGroup('2025052200014', 5000, 12, 'Abierto', 10, '16/07/2024'),
  createGroup('2025052200015', 5000, 24, 'Abierto', 5, '17/07/2024'),
];

export const userPlans: UserPlan[] = [
    { orderId: 1, groupId: '2025052200001', userId: 'user-1', payments: generatePayments(groups[0]) },
    { orderId: 2, groupId: '2025052200002', userId: 'user-1', payments: generatePayments(groups[1]) },
    { orderId: 3, groupId: '2025052200003', userId: 'user-1', payments: generatePayments(groups[2]) },
    { orderId: 4, groupId: '2025052200005', userId: 'user-1', payments: generatePayments(groups[4]) },
    { orderId: 5, groupId: '2025052200006', userId: 'user-1', payments: generatePayments(groups[5]) },
];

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
