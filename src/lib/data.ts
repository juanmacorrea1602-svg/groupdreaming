

'use client';

import type { Group, UserPlan, AuctionPlan, User, FeePayment } from './definitions';
import { parse, differenceInDays } from 'date-fns';

export const currentUser: User = {
    id: 'user-1',
    name: 'Juan Perez',
    avatarUrl: 'https://picsum.photos/seed/100/100/100',
    wallet: {
        balance: 8500.00,
        transactions: [
            { id: 'txn-1', date: '15/07/2024', type: 'Depósito', amount: 10000, description: 'Depósito inicial' },
            { id: 'txn-5', date: '24/07/2024', type: 'Adjudicación', amount: 48000.00, description: 'Adjudicación Grupo 2025052200001 (Sorteo)' },
            { id: 'txn-6', date: '25/07/2024', type: 'Seguro de Caución', amount: -2400.00, description: 'Pago seguro de caución Grupo 2025052200001' },
            { id: 'txn-2', date: '16/07/2024', type: 'Pago de Cuota', amount: -525.50, description: 'Cuota #3 Grupo 2025052200001' },
            { id: 'txn-3', date: '20/07/2024', type: 'Retiro', amount: -1000, description: 'Retiro a cuenta bancaria' },
             { id: 'txn-4', date: '25/07/2024', type: 'Comisión', amount: -290.00, description: 'Comisión por subasta de plan' },
        ],
        autoDebit: {
            enabled: true,
            paymentMethod: 'wallet',
        }
    }
};

export const users: User[] = [
    currentUser,
    {
        id: 'user-2',
        name: 'Maria Garcia',
        avatarUrl: 'https://picsum.photos/seed/102/100/100',
        wallet: {
            balance: 12345.67,
            transactions: [],
            autoDebit: {
                enabled: true,
                paymentMethod: 'bank',
            }
        },
        hasDefaultedOnBid: true,
        reputationScore: 75,
    },
    {
        id: 'user-3',
        name: 'Carlos Rodriguez',
        avatarUrl: 'https://picsum.photos/seed/103/100/100',
        wallet: {
            balance: 500.00,
            transactions: [],
            autoDebit: {
                enabled: false,
                paymentMethod: 'wallet',
            }
        },
        reputationScore: 95,
    },
];

const IVA = 1.21;
const DAILY_MORA_RATE = 0.00026115; // 0.026115%

const calculateMora = (fee: { total: number, date: string, status: FeePayment['status'] }): number => {
    if (fee.status !== 'Vencido') {
        return 0;
    }
    const dueDate = parse(fee.date, 'dd/MM/yyyy', new Date());
    const daysLate = differenceInDays(new Date(), dueDate);

    if (daysLate <= 0) {
        return 0;
    }

    const originalAmount = fee.total;
    const compoundInterest = originalAmount * (Math.pow(1 + DAILY_MORA_RATE, daysLate) - 1);
    
    return compoundInterest;
};

const generateBasePayment = (group: Group, feeNumber: number): Omit<FeePayment, 'feeNumber' | 'date' | 'status' | 'total'> => {
    const alicuota = group.capital / group.term;
    const gastosAdmin = alicuota * 0.10 * IVA;
    
    const saldoDeuda = group.capital - (alicuota * (feeNumber - 1));
    const seguroVida = saldoDeuda * 0.0009;

    const suscripcionFeeTotal = group.capital * 0.03 * IVA;
    const financingTerm = Math.floor(group.term * 0.25);
    const suscripcion = feeNumber <= financingTerm ? (suscripcionFeeTotal / financingTerm) : 0;

    return {
        alicuota,
        gastosAdmin,
        seguroVida,
        suscripcion,
    };
};


export const generatePaymentsForPlan = (group: Group, plan: Partial<UserPlan> = {}): FeePayment[] => {
    if (!group) return [];
    const payments: FeePayment[] = [];
    const startDate = new Date(); // Mock start date
    if (group.status === 'Activo' && group.statusDate) {
        const parts = group.statusDate.split('/');
        startDate.setFullYear(parseInt(parts[2]), parseInt(parts[1]) - 1, parseInt(parts[0]));
    }

    for (let i = 0; i < group.term; i++) {
        const paymentDate = new Date(startDate);
        paymentDate.setMonth(startDate.getMonth() + i);
        paymentDate.setDate(15); // Set due date to 15th of each month

        const basePayment = generateBasePayment(group, i + 1);
        const baseTotal = basePayment.alicuota + basePayment.gastosAdmin + basePayment.seguroVida + basePayment.suscripcion;
        
        const isPaid = paymentDate < new Date();
        const isOverdue = !isPaid && paymentDate < new Date();

        let payment: FeePayment = {
            ...basePayment,
            feeNumber: i + 1,
            date: paymentDate.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric'}),
            status: isPaid ? 'Pagado' : isOverdue ? 'Vencido' : 'Pendiente',
            total: baseTotal,
        };

        if (payment.status === 'Vencido') {
            const mora = calculateMora({ total: baseTotal, date: payment.date, status: payment.status });
            payment.mora = mora;
            payment.total += mora;
        }

        if (group.id === '2025052200001' && i === 1) { // Example of a previously paid late fee
             if (payment.status !== 'Vencido') {
                payment.mora = 15.50; // hardcoded for past example
                payment.status = 'Pagado'; 
                payment.total += 15.50;
            }
        }
        
        payments.push(payment);
    }
    return payments;
}

export const generateGenericPayments = (group: Group): FeePayment[] => {
    if (!group) return [];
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
  get averageFee() { 
      const firstPayment = generateBasePayment(this, 1);
      return firstPayment.alicuota + firstPayment.gastosAdmin + firstPayment.seguroVida + firstPayment.suscripcion;
   }
});

const existingGroups: Group[] = [
  createGroup('2025052200001', 50000, 60, 'Activo', 120, '20/05/2024'),
  createGroup('2025052200002', 25000, 48, 'Abierto', 90, '15/06/2024'),
  createGroup('2025052200003', 100000, 120, 'Activo', 240, '01/01/2022'),
  createGroup('2025052200005', 75000, 84, 'Activo', 150, '01/01/2023'),
  createGroup('2025052200006', 15000, 36, 'Cerrado', 72, '01/01/2020'),
];

// Add adjudication history to active groups
const group1 = existingGroups.find(g => g.id === '2025052200001');
if (group1) {
    group1.adjudicationHistory = [
        { month: 'Mayo 2024', lotteryWinner: 78, bidWinner: 23 },
        { month: 'Junio 2024', lotteryWinner: 45, bidWinner: 88 },
        { month: 'Julio 2024', lotteryWinner: 51, bidWinner: 101 },
    ];
}
const group3 = existingGroups.find(g => g.id === '2025052200003');
if (group3) {
    group3.adjudicationHistory = [
        { month: 'enero 2022', lotteryWinner: 12, bidWinner: 180 },
        { month: 'febrero 2022', lotteryWinner: 19, bidWinner: 201 },
        { month: 'marzo 2022', lotteryWinner: 55, bidWinner: 3 },
        { month: 'abril 2022', lotteryWinner: 143, bidWinner: 112 },
        { month: 'mayo 2022', lotteryWinner: 87, bidWinner: 99 },
        { month: 'junio 2022', lotteryWinner: 210, bidWinner: 41 },
        { month: 'julio 2022', lotteryWinner: 6, bidWinner: 17 },
        { month: 'agosto 2022', lotteryWinner: 93, bidWinner: 50 },
        { month: 'septiembre 2022', lotteryWinner: 111, bidWinner: 134 },
        { month: 'octubre 2022', lotteryWinner: 22, bidWinner: 88 },
        { month: 'noviembre 2022', lotteryWinner: 178, bidWinner: 121 },
        { month: 'diciembre 2022', lotteryWinner: 4, bidWinner: 230 },
        { month: 'enero 2023', lotteryWinner: 123, bidWinner: 66 },
        { month: 'febrero 2023', lotteryWinner: 77, bidWinner: 198 },
        { month: 'marzo 2023', lotteryWinner: 10, bidWinner: 1 },
        { month: 'abril 2023', lotteryWinner: 155, bidWinner: 11 },
        { month: 'mayo 2023', lotteryWinner: 62, bidWinner: 79 },
        { month: 'junio 2023', lotteryWinner: 199, bidWinner: 212 },
        { month: 'julio 2023', lotteryWinner: 33, bidWinner: 147 },
        { month: 'agosto 2023', lotteryWinner: 102, bidWinner: 2 },
        { month: 'septiembre 2023', lotteryWinner: 8, bidWinner: 91 },
        { month: 'octubre 2023', lotteryWinner: 136, bidWinner: 222 },
        { month: 'noviembre 2023', lotteryWinner: 49, bidWinner: 168 },
        { month: 'diciembre 2023', lotteryWinner: 182, bidWinner: 39 },
        { month: 'enero 2024', lotteryWinner: 205, bidWinner: 117 },
        { month: 'febrero 2024', lotteryWinner: 29, bidWinner: 81 },
        { month: 'marzo 2024', lotteryWinner: 163, bidWinner: 53 },
        { month: 'abril 2024', lotteryWinner: 9, bidWinner: 188 },
        { month: 'mayo 2024', lotteryWinner: 115, bidWinner: 233 },
        { month: 'junio 2024', lotteryWinner: 71, bidWinner: 95 },
        { month: 'julio 2024', lotteryWinner: 13, bidWinner: 181 }
    ];
}

const groupWithOverduePlan = existingGroups.find(g => g.id === '2025052200005');
if (groupWithOverduePlan) {
    groupWithOverduePlan.adjudicationHistory = [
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

export const userPlans: UserPlan[] = [
    {
        orderId: 51,
        groupId: '2025052200001',
        userId: 'user-1',
        payments: generatePaymentsForPlan(existingGroups.find(g => g.id === '2025052200001')!),
        adjudicationStatus: 'Adjudicado',
        adjudicationMethod: 'Sorteo',
        adjudicationDate: new Date(new Date().setDate(new Date().getDate() - 1)).toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric'}),
        acquiredViaAuction: true,
        buyerCommissionOnAdjudication: 62.00,
        pendingSubscriptionFee: 0,
    },
    {
        orderId: 15,
        groupId: '2025052200003',
        userId: 'user-1',
        payments: generatePaymentsForPlan(existingGroups.find(g => g.id === '2025052200003')!),
        pendingSubscriptionFee: 0,
    },
    {
        orderId: 23,
        groupId: '2025052200006',
        userId: 'user-1',
        payments: generatePaymentsForPlan(existingGroups.find(g => g.id === '2025052200006')!),
        pendingSubscriptionFee: 0,
    }
];


const calculateMinPrice = (plan: UserPlan, seller: User): number => {
    const totalMora = plan.payments.reduce((acc, p) => acc + (p.mora || 0), 0);
    const unpaidFees = plan.payments.filter(p => p.status === 'Vencido').reduce((sum, fee) => sum + fee.total, 0);

    let penalty = 0;
    if (seller.hasDefaultedOnBid) {
        const group = groups.find(g => g.id === plan.groupId);
        if (group) {
            // Simplified bid amount for penalty calculation
            const estimatedBidAmount = (group.capital / group.term) * 2; 
            penalty = estimatedBidAmount * 0.02 * IVA;
        }
    }
    
    return unpaidFees + totalMora + penalty;
};

const planForAuction1: UserPlan = { 
    orderId: 116, 
    groupId: '2025052200001', 
    userId: 'user-2', 
    payments: generatePaymentsForPlan(groups.find(g => g.id === '2025052200001')!),
    adjudicationStatus: 'Pendiente de Garantía',
    adjudicationMethod: 'Sorteo',
    adjudicationDate: new Date(new Date().setDate(new Date().getDate() - 1)).toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric'}),
    buyerCommissionOnAdjudication: 150.50, // Example of a pending commission
    pendingSubscriptionFee: 0, // Assume it was paid off or deducted
};

// Simulate a plan with 3 overdue payments to trigger forced auction
const planForForcedAuction: UserPlan = { 
    orderId: 99, 
    groupId: '2025052200005', 
    userId: 'user-3', 
    payments: generatePaymentsForPlan(groups.find(g => g.id === '2025052200005')!, {}).map((p, i) => {
        const paymentDate = parse(p.date, 'dd/MM/yyyy', new Date());
        if (paymentDate < new Date() && i > 15 && i < 19) { // Make some past fees overdue
            const newPayment = { ...p, status: 'Vencido' as 'Vencido' };
            const mora = calculateMora({ total: newPayment.total, date: newPayment.date, status: newPayment.status });
            newPayment.mora = mora;
            newPayment.total += mora;
            return newPayment;
        }
        return p;
    }),
    pendingSubscriptionFee: 550, // Example of pending fee
};
if (planForForcedAuction.payments.filter(p => p.status === 'Vencido').length >= 3) {
    (planForForcedAuction as any).forcedAuction = true;
}
userPlans.push(planForForcedAuction);



export const auctionPlans: AuctionPlan[] = [
    {
        id: 'auc-1',
        plan: planForAuction1,
        group: groups.find(g => g.id === planForAuction1.groupId)!,
        sellerId: 'user-2',
        get minPrice() { 
            const seller = users.find(u => u.id === this.sellerId)!;
            return calculateMinPrice(this.plan, seller); 
        },
        maxPrice: 0,
        get currentBid() { return Math.max(this.minPrice, 3100); }, // Mocked current bid
        bidders: 3,
        endDate: new Date(new Date().getTime() + 48 * 60 * 60 * 1000), 
    },
    {
        id: 'auc-2',
        plan: { orderId: 88, groupId: '2025052200003', userId: 'user-3', payments: generatePaymentsForPlan(groups.find(g => g.id === '2025052200003')!), pendingSubscriptionFee: 0 },
        group: groups.find(g => g.id === '2025052200003')!,
        sellerId: 'user-3',
        get minPrice() { 
            const seller = users.find(u => u.id === this.sellerId)!;
            return calculateMinPrice(this.plan, seller);
        },
        maxPrice: 0, 
        get currentBid() { return Math.max(this.minPrice, 1200); }, // Mocked current bid
        bidders: 1,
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

export const getCurrentUser = (): User => {
    return currentUser;
}
