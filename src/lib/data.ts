
import type { Group, UserPlan, FeePayment, AdjudicationHistory, AuctionPlan, User, Transaction } from './definitions';
import { format, addMonths, subDays, addDays, differenceInMonths, parse, isValid, startOfMonth } from 'date-fns';
import { es } from 'date-fns/locale';

// MOCK DATA GENERATION

export function generatePayments(term: number, capital: number, paidCount: number): FeePayment[] {
    const alicuota = capital / term;
    return Array.from({ length: term }, (_, i) => {
        const feeNumber = i + 1;
        const date = format(addMonths(new Date(2022, 5, 15), i), 'dd/MM/yyyy'); // Start date pushed back
        const status = i < paidCount ? 'Pagado' : 'Pendiente';
        const gastosAdmin = alicuota * 0.1;
        const seguroVida = (capital - (i * alicuota)) * 0.0009;
        const suscripcion = i < term * 0.25 ? (capital * 0.03) / (term * 0.25) : 0;
        const total = alicuota + gastosAdmin + seguroVida + suscripcion;
        return { feeNumber, date, status, alicuota, gastosAdmin, seguroVida, suscripcion, total };
    });
}

export function generateAdjudicationHistory(startDateStr: string, months: number): AdjudicationHistory[] {
    const startDate = parse(startDateStr, 'dd/MM/yyyy', new Date());
    if (!isValid(startDate) || months <= 0) return [];
    
    return Array.from({ length: months }, (_, i) => {
        const monthDate = addMonths(startDate, i);
        return {
            month: format(monthDate, 'MMMM yyyy', { locale: es }).toLowerCase(),
            lotteryWinner: Math.floor(Math.random() * 120) + 1,
            lotterySubstitute1: Math.floor(Math.random() * 120) + 1,
            lotterySubstitute2: Math.floor(Math.random() * 120) + 1,
            bidWinner: Math.floor(Math.random() * 120) + 1,
            bidSubstitute: Math.floor(Math.random() * 120) + 1,
        };
    });
}


export function generateGenericPayments(group: Group): FeePayment[] {
    return generatePayments(group.term, group.capital, 0);
}

const now = new Date();
const group1StartDate = '01/01/2024';
const group4StartDate = '15/03/2024';
const group8StartDate = '01/06/2022'; // Pushed back 2 years to have 24 months of history

const monthsSinceGroup1Start = differenceInMonths(now, parse(group1StartDate, 'dd/MM/yyyy', new Date())) + 1;
const monthsSinceGroup4Start = differenceInMonths(now, parse(group4StartDate, 'dd/MM/yyyy', new Date())) + 1;
const group8PaidFees = 24;

const group8History = generateAdjudicationHistory(group8StartDate, group8PaidFees);
// Manually set user as winner in month 1 for consistency
group8History[0].bidWinner = 5;

export const allGroups: Group[] = [
    { id: 'GR-001', capital: 50000, term: 60, status: 'Activo', statusDate: group1StartDate, members: 120, totalMembers: 120, averageFee: 985.50, adjudicationHistory: generateAdjudicationHistory(group1StartDate, monthsSinceGroup1Start) },
    { id: 'GR-002', capital: 20000, term: 48, status: 'Pendiente', statusDate: '01/06/2024', members: 96, totalMembers: 96, averageFee: 490.25 },
    { id: 'GR-003', capital: 100000, term: 60, status: 'Cerrado', statusDate: '01/12/2020', members: 120, totalMembers: 120, averageFee: 1950.00 },
    { id: 'GR-004', capital: 75000, term: 50, status: 'Activo', statusDate: group4StartDate, members: 100, totalMembers: 100, averageFee: 1750.00, adjudicationHistory: generateAdjudicationHistory(group4StartDate, monthsSinceGroup4Start) },
    { id: 'GR-005', capital: 10000, term: 24, status: 'Abierto', statusDate: '01/07/2024', members: 10, totalMembers: 48, averageFee: 510.00 },
    { id: 'GR-006', capital: 10000, term: 36, status: 'Abierto', statusDate: '01/07/2024', members: 40, totalMembers: 72, averageFee: 340.50 },
    { id: 'GR-007', capital: 25000, term: 40, status: 'Abierto', statusDate: '01/07/2024', members: 5, totalMembers: 80, averageFee: 700.00 },
    { id: 'GR-008', capital: 30000, term: 30, status: 'Activo', statusDate: group8StartDate, members: 60, totalMembers: 60, averageFee: 1150.00, adjudicationHistory: group8History },
];

export const allPlans: { [key: string]: UserPlan } = {
    'GR-002': { orderId: 15, groupId: 'GR-002', userId: 'user-123', payments: generatePayments(48, 20000, 0) },
    'GR-006': { orderId: 21, groupId: 'GR-006', userId: 'user-123', payments: generatePayments(36, 10000, 0) },
    'GR-007': { orderId: 7, groupId: 'GR-007', userId: 'user-123', payments: generatePayments(40, 25000, 0) },
    'GR-008': { 
        orderId: 5, 
        groupId: 'GR-008', 
        userId: 'user-123', 
        payments: generatePayments(30, 30000, group8PaidFees),
    },
};


export const mockUsers: User[] = [
    { id: 'user-abc', name: 'Vendedor Anónimo 1', avatarUrl: '', wallet: { balance: 0, transactions: [], autoDebit: { enabled: true, paymentMethod: 'wallet' } } },
    { id: 'user-def', name: 'Vendedor Anónimo 2', avatarUrl: '', wallet: { balance: 0, transactions: [], autoDebit: { enabled: true, paymentMethod: 'wallet' } }, hasDefaultedOnBid: true },
    { id: 'user-ghi', name: 'Vendedor Anónimo 3', avatarUrl: '', wallet: { balance: 0, transactions: [], autoDebit: { enabled: true, paymentMethod: 'wallet' } } },
];

const mockPlansForAuction: UserPlan[] = [
     // Plan Adjudicado en un grupo Activo
    { orderId: 42, groupId: 'GR-001', userId: 'user-abc', payments: generatePayments(60, 50000, monthsSinceGroup1Start), adjudicationStatus: 'Adjudicado', adjudicationMethod: 'Sorteo', adjudicationDate: '15/02/2024' },
    // Plan NO adjudicado en un grupo Activo
    { orderId: 88, groupId: 'GR-004', userId: 'user-def', payments: generatePayments(50, 75000, monthsSinceGroup4Start) },
    // Plan NO adjudicado en un grupo Activo
    { orderId: 23, groupId: 'GR-001', userId: 'user-ghi', payments: generatePayments(60, 50000, monthsSinceGroup1Start) },
];

// Set adjudication for auction plan to be consistent
const group1PlanAdjudicationDate = addMonths(parse(group1StartDate, 'dd/MM/yyyy', new Date()), 1);
mockPlansForAuction[0].adjudicationDate = format(group1PlanAdjudicationDate, 'dd/MM/yyyy');
const group1HistoryForAuction = allGroups.find(g => g.id === 'GR-001')?.adjudicationHistory;
if(group1HistoryForAuction && group1HistoryForAuction.length > 1) {
    group1HistoryForAuction[1].lotteryWinner = 42; // Set plan's orderId as winner
}


export const auctionPlans: AuctionPlan[] = [
    {
        id: 'AUC-001',
        plan: mockPlansForAuction[0],
        group: allGroups.find(g => g.id === 'GR-001')!,
        sellerId: mockUsers[0].id,
        minPrice: 12000,
        maxPrice: 40000,
        currentBid: 14500,
        bidders: 8,
        endDate: addDays(new Date(), 1)
    },
    {
        id: 'AUC-002',
        plan: mockPlansForAuction[1],
        group: allGroups.find(g => g.id === 'GR-004')!,
        sellerId: mockUsers[1].id,
        minPrice: 8000,
        maxPrice: 60000,
        currentBid: 9200,
        bidders: 5,
        endDate: addDays(new Date(), 2)
    },
    {
        id: 'AUC-003',
        plan: mockPlansForAuction[2],
        group: allGroups.find(g => g.id === 'GR-001')!,
        sellerId: mockUsers[2].id,
        minPrice: 7500,
        maxPrice: 45000,
        currentBid: 7500,
        bidders: 0,
        endDate: addDays(new Date(), 1)
    }
];

const generateTransactions = (): Transaction[] => {
    const today = new Date();
    return [
        { id: 'tx-1', date: format(today, 'dd/MM/yyyy'), type: 'Pago de Cuota', amount: -985.50, description: 'Cuota #6 - Grupo GR-001' },
        { id: 'tx-2', date: format(subDays(today, 5), 'dd/MM/yyyy'), type: 'Depósito', amount: 2000.00, description: 'Transferencia bancaria' },
        { id: 'tx-3', date: format(subDays(today, 15), 'dd/MM/yyyy'), type: 'Comisión', amount: -50.00, description: 'Comisión de subasta - Plan #23' },
        { id: 'tx-4', date: format(subDays(today, 32), 'dd/MM/yyyy'), type: 'Pago de Cuota', amount: -985.50, description: 'Cuota #5 - Grupo GR-001' },
        { id: 'tx-5', date: format(subDays(today, 40), 'dd/MM/yyyy'), type: 'Adjudicación', amount: 50000.00, description: 'Capital Grupo GR-001' },
    ];
};

export const getCurrentUser = (): User => ({
    id: 'user-123',
    name: 'Juan Perez',
    avatarUrl: '/avatars/01.png',
    wallet: {
        balance: 8500.00,
        transactions: generateTransactions(),
        autoDebit: {
            enabled: true,
            paymentMethod: 'wallet',
        }
    }
});
