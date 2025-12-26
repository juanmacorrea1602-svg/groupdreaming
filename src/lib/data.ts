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

const generateBasePayment = (group: Group, feeNumber: number): Omit<FeePayment, 'feeNumber' | 'date' | 'status' | 'total'> => {
    const alicuota = group.capital / group.term;
    const gastosAdmin = alicuota * 0.10 * 1.21;
    const seguroVida = (group.capital * (1 - (feeNumber / group.term))) * 0.0009;
    const suscripcion = feeNumber <= group.term * 0.25 ? ((group.capital * 0.03 * 1.21) / (group.term * 0.25)) : 0;

    return {
        alicuota,
        gastosAdmin,
        seguroVida,
        suscripcion,
    };
};


export const generatePaymentsForPlan = (group: Group): FeePayment[] => {
    const payments: FeePayment[] = [];
    const startDate = new Date(); // Mock start date
    if (group.status === 'Activo' && group.statusDate) {
        const parts = group.statusDate.split('/');
        startDate.setFullYear(parseInt(parts[2]), parseInt(parts[1]) - 1, parseInt(parts[0]));
    }

    for (let i = 0; i < group.term; i++) {
        const paymentDate = new Date(startDate);
        paymentDate.setMonth(startDate.getMonth() + i);

        const basePayment = generateBasePayment(group, i + 1);
        let total = basePayment.alicuota + basePayment.gastosAdmin + basePayment.seguroVida + basePayment.suscripcion;
        
        let payment: FeePayment = {
            ...basePayment,
            feeNumber: i + 1,
            date: paymentDate.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric'}),
            status: paymentDate < new Date() ? 'Pagado' : 'Pendiente',
            total,
        };

        // Add special conditions for mock data
        if (group.id === '2025052200001' && i === 1) { // Late fee
            payment.mora = 150.50;
            payment.status = 'Pagado'; // Was late, but now paid
            payment.total += 150.50;
        }
        
        if (i === 5 && group.id === '2025052200002') {
            payment.licitacion = 5000;
        }


        payments.push(payment);
    }
    return payments;
}

export const generateGenericPayments = (group: Group): FeePayment[] => {
    const payments: FeePayment[] = [];
    const today = new Date();

    for (let i = 0; i < group.term; i++) {
        const paymentDate = new Date(today);
        paymentDate.setMonth(today.getMonth() + i);

        const basePayment = generateBasePayment(group, i + 1);
        const total = basePayment.alicuota + basePayment.gastosAdmin + basePayment.seguroVida + basePayment.suscripcion;
        
        const payment: FeePayment = {
            ...basePayment,
            feeNumber: i + 1,
            date: `Mes ${i + 1}`,
            status: 'Pendiente',
            total,
        };
        payments.push(payment);
    }
    return payments;
};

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

const existingGroups: Group[] = [
  createGroup('2025052200001', 50000, 60, 'Activo', 120, '20/05/2024'),
  createGroup('2025052200002', 25000, 48, 'Abierto', 90, '15/06/2024'),
  createGroup('2025052200003', 100000, 120, 'Activo', 240, '01/07/2024'),
  createGroup('2025052200005', 75000, 84, 'Activo', 168, '01/01/2023'),
  createGroup('2025052200006', 15000, 36, 'Cerrado', 72, '01/01/2020'),
];

// Add adjudication history to active groups
const group1 = existingGroups.find(g => g.id === '2025052200001');
if (group1) {
    group1.adjudicationHistory = [
        { month: 'Mayo 2024', lotteryWinner: 78, bidWinner: 23 },
        { month: 'Junio 2024', lotteryWinner: 45, bidWinner: 88 },
        { month: 'Julio 2024', lotteryWinner: 12, bidWinner: 101 },
    ];
}
const group3 = existingGroups.find(g => g.id === '2025052200003');
if (group3) {
    group3.adjudicationHistory = [
        { month: 'Julio 2024', lotteryWinner: 12, bidWinner: 180 }
    ];
}

const group5 = existingGroups.find(g => g.id === '2025052200005');
if (group5) {
    group5.adjudicationHistory = [
        { month: 'Enero 2023', lotteryWinner: 1, bidWinner: 80 },
        { month: 'Febrero 2023', lotteryWinner: 22, bidWinner: 5 },
        { month: 'Marzo 2023', lotteryWinner: 43, bidWinner: 150 },
        { month: 'Abril 2023', lotteryWinner: 91, bidWinner: 33 },
        { month: 'Mayo 2023', lotteryWinner: 7, bidWinner: 121 },
        { month: 'Junio 2023', lotteryWinner: 65, bidWinner: 4 },
        { month: 'Julio 2023', lotteryWinner: 111, bidWinner: 99 },
    ];
}


const generatedGroups: Group[] = [];
const capitals = [5000, 10000, 15000, 20000, 30000, 40000, 50000, 75000, 100000];
const allTerms = Array.from({ length: 10 }, (_, i) => (i + 1) * 12); // [12, 24, 36, 48, 60, 72, 84, 96, 108, 120]
let groupCounter = 100;

capitals.forEach(capital => {
    let availableTerms = allTerms;

    if (capital >= 50000) {
        availableTerms = allTerms.filter(t => [60,72,84,96,108,120].includes(t));
    } else if (capital >= 30000) {
        availableTerms = allTerms.filter(t => ![12, 24, 36].includes(t));
    }
    
    availableTerms.forEach(term => {
        if ((capital / term) > 1500) {
            return;
        }

        const id = `G-${capital}-${term}`;
        const existing = existingGroups.find(g => g.capital === capital && g.term === term);
        if (!existing) {
            const deterministicValue = (capital / 1000 + term) % (term * 2);
            generatedGroups.push(
                createGroup(
                    `gen-${groupCounter++}`,
                    capital,
                    term,
                    'Abierto',
                    deterministicValue, 
                    '20/07/2024'
                )
            );
        }
    });
});


export const groups: Group[] = [...existingGroups, ...generatedGroups];

// Helper to generate unique random orderIds for a group
const assignedOrderIds: { [groupId: string]: number[] } = {};

const getUniqueRandomOrderId = (group: Group): number => {
  if (!assignedOrderIds[group.id]) {
    assignedOrderIds[group.id] = [];
  }

  let orderId;
  do {
    orderId = Math.floor(Math.random() * group.totalMembers) + 1;
  } while (assignedOrderIds[group.id].includes(orderId));
  
  assignedOrderIds[group.id].push(orderId);
  return orderId;
};

export const userPlans: UserPlan[] = existingGroups.map((group, index) => {
    const plan: UserPlan = {
        orderId: getUniqueRandomOrderId(group),
        groupId: group.id,
        userId: 'user-1',
        payments: generatePaymentsForPlan(group)
    };
    
    if (index === 0) {
        plan.adjudicationStatus = 'Pendiente de Garantía';
        plan.adjudicationMethod = 'Sorteo';
        const today = new Date();
        today.setDate(today.getDate() - 1);
        plan.adjudicationDate = today.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric'});
    }
    if (index === 2) {
         plan.adjudicationStatus = 'Adjudicado';
        plan.adjudicationMethod = 'Licitación';
        const today = new Date();
        today.setDate(today.getDate() - 30);
        plan.adjudicationDate = today.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric'});
    }


    return plan;
});


const calculateMinPrice = (plan: UserPlan): number => {
    const totalMora = plan.payments.reduce((acc, p) => acc + (p.mora || 0), 0);
    const paidAlicuotasTotal = plan.payments
        .filter(p => p.status === 'Pagado')
        .reduce((acc, p) => acc + p.alicuota, 0);
    
    return totalMora + (paidAlicuotasTotal * 0.5);
};

const planForAuction1: UserPlan = { 
    orderId: getUniqueRandomOrderId(groups[0]), 
    groupId: '2025052200001', 
    userId: 'user-2', 
    payments: generatePaymentsForPlan(groups[0]),
    adjudicationStatus: 'Pendiente de Garantía',
    adjudicationMethod: 'Sorteo',
    adjudicationDate: new Date(new Date().setDate(new Date().getDate() - 1)).toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric'})
};


export const auctionPlans: AuctionPlan[] = [
    {
        id: 'auc-1',
        plan: planForAuction1,
        group: groups.find(g => g.id === planForAuction1.groupId)!,
        sellerId: 'user-2',
        get minPrice() { return calculateMinPrice(this.plan); },
        maxPrice: 0,
        get currentBid() { return Math.round(this.minPrice); },
        bidders: 0,
        endDate: new Date(new Date().getTime() + 48 * 60 * 60 * 1000), 
    },
    {
        id: 'auc-2',
        plan: { orderId: getUniqueRandomOrderId(groups[2]), groupId: '2025052200003', userId: 'user-3', payments: generatePaymentsForPlan(groups[2]) },
        group: groups.find(g => g.id === '2025052200003')!,
        sellerId: 'user-3',
        get minPrice() { return calculateMinPrice(this.plan); },
        maxPrice: 0, 
        get currentBid() { return Math.round(this.minPrice); },
        bidders: 0,
        endDate: new Date(new Date().getTime() + 48 * 60 * 60 * 1000), 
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

export const getGroupById = (id: string): Group | undefined => {
    return groups.find(g => g.id === id);
}

export const getPlanDetails = (groupId: string): UserPlan | undefined => {
    return userPlans.find(p => p.groupId === groupId && p.userId === currentUser.id);
}
