

import type { Group, UserPlan, FeePayment, AdjudicationHistory, AuctionPlan, User, Transaction } from './definitions';
import { format, addMonths, subDays, addDays, differenceInMonths, parse, isValid, startOfMonth } from 'date-fns';
import { es } from 'date-fns/locale';

// MOCK DATA GENERATION

export function generatePayments(term: number, capital: number, paidCount: number): FeePayment[] {
    const alicuota = capital / term;
    return Array.from({ length: term }, (_, i) => {
        const feeNumber = i + 1;
        const date = format(addMonths(startOfMonth(new Date()), i), 'dd/MM/yyyy');
        const status = i < paidCount ? 'Pagado' : 'Pendiente';
        
        // Simplified fee calculation for this mock.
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

function calculateAverageFee(capital: number, term: number): number {
    const alicuota = capital / term;
    const gastosAdmin = alicuota * 0.1;
    // Estimate average insurance over the term for simplicity
    const averageCapitalBalance = capital * 0.5; 
    const seguroVida = averageCapitalBalance * 0.0009;
    const suscripcion = (capital * 0.03) / term;
    return alicuota + gastosAdmin + seguroVida + suscripcion;
}

function generatePredefinedGroups(): Group[] {
    const groups: Group[] = [];
    let groupCounter = 1;

    const capitalOptions = Array.from({ length: 10 }, (_, i) => 5000 * (i + 1)); // 5k to 50k
    const termOptions = Array.from({ length: 10 }, (_, i) => 12 * (i + 1)); // 12 to 120 months

    for (const capital of capitalOptions) {
        for (const term of termOptions) {
            const averageFee = calculateAverageFee(capital, term);

            if (averageFee < 1500) {
                const totalMembers = term; // Simplified: 1 member per month
                groups.push({
                    id: `GR-${String(groupCounter++).padStart(3, '0')}`,
                    capital,
                    term,
                    status: 'Abierto',
                    statusDate: format(new Date(), 'dd/MM/yyyy'),
                    members: Math.floor(Math.random() * (totalMembers * 0.5)), // Random progress for open groups
                    totalMembers,
                    averageFee,
                });
            }
        }
    }
    return groups;
}


export function generateGenericPayments(group: Group): FeePayment[] {
    return generatePayments(group.term, group.capital, 0);
}

// Generate predefined groups
export const allGroups: Group[] = generatePredefinedGroups();


// Mock data for user's specific plans. Associate them with some of the generated groups.
const groupForPlan1 = allGroups.find(g => g.capital === 20000 && g.term === 48) || allGroups[1];
const groupForPlan2 = allGroups.find(g => g.capital === 10000 && g.term === 36) || allGroups[5];
const groupForPlan3 = allGroups.find(g => g.capital === 25000 && g.term === 48) || allGroups[6]; // Adjusted term to find a match
const groupForPlan4 = allGroups.find(g => g.capital === 30000 && g.term === 24) || allGroups[7]; // Adjusted term to find a match

// Make sure these groups exist before creating plans for them
if (groupForPlan1) groupForPlan1.status = 'Pendiente';
if (groupForPlan2) groupForPlan2.status = 'Abierto';
if (groupForPlan3) groupForPlan3.status = 'Abierto';
if (groupForPlan4) {
    groupForPlan4.status = 'Activo';
    groupForPlan4.statusDate = format(subDays(new Date(), 30 * 24), 'dd/MM/yyyy'); // 24 months ago
    groupForPlan4.adjudicationHistory = generateAdjudicationHistory(groupForPlan4.statusDate, 24);
    groupForPlan4.members = groupForPlan4.totalMembers;
}

export const allPlans: { [key: string]: UserPlan } = {};
if (groupForPlan1) allPlans[groupForPlan1.id] = { orderId: 15, groupId: groupForPlan1.id, userId: 'user-123', payments: generatePayments(groupForPlan1.term, groupForPlan1.capital, 0) };
if (groupForPlan2) allPlans[groupForPlan2.id] = { orderId: 21, groupId: groupForPlan2.id, userId: 'user-123', payments: generatePayments(groupForPlan2.term, groupForPlan2.capital, 0) };
if (groupForPlan3) allPlans[groupForPlan3.id] = { orderId: 7, groupId: groupForPlan3.id, userId: 'user-123', payments: generatePayments(groupForPlan3.term, groupForPlan3.capital, 0) };
if (groupForPlan4) allPlans[groupForPlan4.id] = { orderId: 5, groupId: groupForPlan4.id, userId: 'user-123', payments: generatePayments(groupForPlan4.term, groupForPlan4.capital, 24) };


export const mockUsers: User[] = [
    { id: 'user-abc', name: 'Vendedor Anónimo 1', avatarUrl: '', wallet: { balance: 0, transactions: [], autoDebit: { enabled: true, paymentMethod: 'wallet' } } },
    { id: 'user-def', name: 'Vendedor Anónimo 2', avatarUrl: '', wallet: { balance: 0, transactions: [], autoDebit: { enabled: true, paymentMethod: 'wallet' } }, hasDefaultedOnBid: true },
    { id: 'user-ghi', name: 'Vendedor Anónimo 3', avatarUrl: '', wallet: { balance: 0, transactions: [], autoDebit: { enabled: true, paymentMethod: 'wallet' } } },
];


// MOCK AUCTION DATA - Ensure it uses groups that exist
const groupForAuction1 = allGroups.find(g => g.capital === 50000 && g.term === 60);
const groupForAuction2 = allGroups.find(g => g.capital === 40000 && g.term === 48);
const groupForAuction3 = allGroups.find(g => g.capital === 50000 && g.term === 60);

const mockPlansForAuction: UserPlan[] = [];
if (groupForAuction1) {
    const monthsSinceStart = 2; // Simulate 2 months passed
    groupForAuction1.status = 'Activo';
    groupForAuction1.statusDate = format(subDays(new Date(), 30 * monthsSinceStart), 'dd/MM/yyyy');
    groupForAuction1.adjudicationHistory = generateAdjudicationHistory(groupForAuction1.statusDate, monthsSinceStart);
    const adjudicationDate = addMonths(parse(groupForAuction1.statusDate, 'dd/MM/yyyy', new Date()), 1);

    mockPlansForAuction.push({
        orderId: 42,
        groupId: groupForAuction1.id,
        userId: 'user-abc',
        payments: generatePayments(groupForAuction1.term, groupForAuction1.capital, monthsSinceStart),
        adjudicationStatus: 'Adjudicado',
        adjudicationMethod: 'Sorteo',
        adjudicationDate: format(adjudicationDate, 'dd/MM/yyyy'),
    });
}
if (groupForAuction2) {
    const monthsSinceStart = 5;
    groupForAuction2.status = 'Activo';
    groupForAuction2.statusDate = format(subDays(new Date(), 30 * monthsSinceStart), 'dd/MM/yyyy');
     mockPlansForAuction.push({ orderId: 88, groupId: groupForAuction2.id, userId: 'user-def', payments: generatePayments(groupForAuction2.term, groupForAuction2.capital, monthsSinceStart) });
}
if (groupForAuction3) {
     mockPlansForAuction.push({ orderId: 23, groupId: groupForAuction3.id, userId: 'user-ghi', payments: generatePayments(groupForAuction3.term, groupForAuction3.capital, 2) });
}


export const auctionPlans: AuctionPlan[] = [];

if (mockPlansForAuction[0] && groupForAuction1) {
    auctionPlans.push({
        id: 'AUC-001',
        plan: mockPlansForAuction[0],
        group: groupForAuction1,
        sellerId: mockUsers[0].id,
        minPrice: 12000,
        maxPrice: 40000,
        currentBid: 14500,
        bidders: 8,
        endDate: addDays(new Date(), 1)
    });
}
if (mockPlansForAuction[1] && groupForAuction2) {
    auctionPlans.push({
        id: 'AUC-002',
        plan: mockPlansForAuction[1],
        group: groupForAuction2,
        sellerId: mockUsers[1].id,
        minPrice: 8000,
        maxPrice: 60000,
        currentBid: 9200,
        bidders: 5,
        endDate: addDays(new Date(), 2)
    });
}
if (mockPlansForAuction[2] && groupForAuction3) {
     auctionPlans.push({
        id: 'AUC-003',
        plan: mockPlansForAuction[2],
        group: groupForAuction3,
        sellerId: mockUsers[2].id,
        minPrice: 7500,
        maxPrice: 45000,
        currentBid: 7500,
        bidders: 0,
        endDate: addDays(new Date(), 1)
    });
}


const generateTransactions = (): Transaction[] => {
    const today = new Date();
    return [
        { id: 'tx-1', date: format(today, 'dd/MM/yyyy'), type: 'Pago de Cuota', amount: -985.50, description: 'Cuota #24 - Grupo GR-008' },
        { id: 'tx-2', date: format(subDays(today, 5), 'dd/MM/yyyy'), type: 'Depósito', amount: 2000.00, description: 'Transferencia bancaria' },
        { id: 'tx-3', date: format(subDays(today, 15), 'dd/MM/yyyy'), type: 'Comisión', amount: -50.00, description: 'Comisión de subasta - Plan #23' },
        { id: 'tx-4', date: format(subDays(today, 32), 'dd/MM/yyyy'), type: 'Pago de Cuota', amount: -985.50, description: 'Cuota #23 - Grupo GR-008' },
        { id: 'tx-5', date: format(subDays(today, 40), 'dd/MM/yyyy'), type: 'Adjudicación', amount: 30000.00, description: 'Capital Grupo GR-008' },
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