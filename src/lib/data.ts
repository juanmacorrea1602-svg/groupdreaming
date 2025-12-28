

import type { Group, UserPlan, FeePayment, AdjudicationHistory, AuctionPlan, User, Transaction } from './definitions';
import { format, addMonths, subDays, addDays, differenceInMonths, parse, isValid, startOfMonth } from 'date-fns';
import { es } from 'date-fns/locale';

// MOCK DATA GENERATION

export function generatePayments(term: number, capital: number, paidCount: number): FeePayment[] {
    const alicuota = capital / term;
    return Array.from({ length: term }, (_, i) => {
        const feeNumber = i + 1;
        const date = format(addMonths(startOfMonth(new Date()), i - paidCount), 'dd/MM/yyyy');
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
const groupForPlan1 = allGroups.find(g => g.capital === 20000 && g.term === 48);
const groupForPlan2 = allGroups.find(g => g.capital === 10000 && g.term === 36);
const groupForPlan3 = allGroups.find(g => g.capital === 25000 && g.term === 48);
const groupForPlan4 = allGroups.find(g => g.capital === 30000 && g.term === 24);

// Make sure these groups exist before creating plans for them
if (groupForPlan1) {
    groupForPlan1.status = 'Pendiente';
    groupForPlan1.members = groupForPlan1.totalMembers - 5; // Almost full
}
if (groupForPlan2) groupForPlan2.status = 'Abierto';
if (groupForPlan3) groupForPlan3.status = 'Abierto';

if (groupForPlan4) {
    const paidInstallments = 24;
    groupForPlan4.status = 'Cerrado'; // A plan with all installments paid should be closed
    groupForPlan4.statusDate = format(subDays(new Date(), 30 * paidInstallments), 'dd/MM/yyyy'); 
    groupForPlan4.adjudicationHistory = generateAdjudicationHistory(groupForPlan4.statusDate, paidInstallments);
    groupForPlan4.members = groupForPlan4.totalMembers;
}


export const allPlans: { [key: string]: UserPlan } = {};
if (groupForPlan1) allPlans[groupForPlan1.id] = { orderId: 15, groupId: groupForPlan1.id, userId: 'user-123', payments: generatePayments(groupForPlan1.term, groupForPlan1.capital, 0) };
if (groupForPlan2) allPlans[groupForPlan2.id] = { orderId: 21, groupId: groupForPlan2.id, userId: 'user-123', payments: generatePayments(groupForPlan2.term, groupForPlan2.capital, 0) };
if (groupForPlan3) allPlans[groupForPlan3.id] = { orderId: 7, groupId: groupForPlan3.id, userId: 'user-123', payments: generatePayments(groupForPlan3.term, groupForPlan3.capital, 0) };
if (groupForPlan4) {
    const paidInstallments = 24;
    const planPayments = generatePayments(groupForPlan4.term, groupForPlan4.capital, paidInstallments);
    allPlans[groupForPlan4.id] = { 
        orderId: 5, 
        groupId: groupForPlan4.id, 
        userId: 'user-123', 
        payments: planPayments,
    };
}


export const mockUsers: User[] = [
    { id: 'user-abc', name: 'Vendedor Anónimo 1', avatarUrl: '', wallet: { balance: 0, transactions: [], autoDebit: { enabled: true, paymentMethod: 'wallet' } } },
    { id: 'user-def', name: 'Vendedor Anónimo 2', avatarUrl: '', wallet: { balance: 0, transactions: [], autoDebit: { enabled: true, paymentMethod: 'wallet' } }, hasDefaultedOnBid: true },
    { id: 'user-ghi', name: 'Vendedor Anónimo 3', avatarUrl: '', wallet: { balance: 0, transactions: [], autoDebit: { enabled: true, paymentMethod: 'wallet' } } },
];


// MOCK AUCTION DATA - Ensure it uses groups that exist
const groupForAuction1 = allGroups.find(g => g.capital === 50000 && g.term === 60);
const groupForAuction2 = allGroups.find(g => g.capital === 40000 && g.term === 48);
const groupForAuction3 = allGroups.find(g => g.capital === 15000 && g.term === 24);

const mockPlansForAuction: { [key: string]: UserPlan } = {};
if (groupForAuction1) {
    const monthsSinceStart = 2; // Simulate 2 months passed
    groupForAuction1.status = 'Activo';
    groupForAuction1.statusDate = format(subDays(new Date(), 30 * monthsSinceStart), 'dd/MM/yyyy');
    groupForAuction1.adjudicationHistory = generateAdjudicationHistory(groupForAuction1.statusDate, monthsSinceStart);
    const adjudicationDate = addMonths(parse(groupForAuction1.statusDate, 'dd/MM/yyyy', new Date()), 1);

    mockPlansForAuction[groupForAuction1.id] = {
        orderId: 42,
        groupId: groupForAuction1.id,
        userId: 'user-abc',
        payments: generatePayments(groupForAuction1.term, groupForAuction1.capital, monthsSinceStart),
        adjudicationStatus: 'Adjudicado',
        adjudicationMethod: 'Sorteo',
        adjudicationDate: format(adjudicationDate, 'dd/MM/yyyy'),
    };
}
if (groupForAuction2) {
    const monthsSinceStart = 5;
    groupForAuction2.status = 'Activo';
    groupForAuction2.statusDate = format(subDays(new Date(), 30 * monthsSinceStart), 'dd/MM/yyyy');
    mockPlansForAuction[groupForAuction2.id] = { orderId: 88, groupId: groupForAuction2.id, userId: 'user-def', payments: generatePayments(groupForAuction2.term, groupForAuction2.capital, monthsSinceStart) };
}
if (groupForAuction3) {
    const monthsSinceStart = 1;
    groupForAuction3.status = 'Activo';
    groupForAuction3.statusDate = format(subDays(new Date(), 30 * monthsSinceStart), 'dd/MM/yyyy');
    mockPlansForAuction[groupForAuction3.id] = { orderId: 23, groupId: groupForAuction3.id, userId: 'user-ghi', payments: generatePayments(groupForAuction3.term, groupForAuction3.capital, monthsSinceStart) };
}


export const auctionPlans: AuctionPlan[] = [];

if (groupForAuction1 && mockPlansForAuction[groupForAuction1.id]) {
    auctionPlans.push({
        id: 'AUC-001',
        plan: mockPlansForAuction[groupForAuction1.id],
        group: groupForAuction1,
        sellerId: mockUsers[0].id,
        minPrice: 12000,
        maxPrice: 40000,
        currentBid: 14500,
        bidders: 8,
        endDate: addDays(new Date(), 1)
    });
}
if (groupForAuction2 && mockPlansForAuction[groupForAuction2.id]) {
    auctionPlans.push({
        id: 'AUC-002',
        plan: mockPlansForAuction[groupForAuction2.id],
        group: groupForAuction2,
        sellerId: mockUsers[1].id,
        minPrice: 8000,
        maxPrice: 60000,
        currentBid: 9200,
        bidders: 5,
        endDate: addDays(new Date(), 2)
    });
}
if (groupForAuction3 && mockPlansForAuction[groupForAuction3.id]) {
     auctionPlans.push({
        id: 'AUC-003',
        plan: mockPlansForAuction[groupForAuction3.id],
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
    let balance = 8500;
    const today = new Date();
    const transactions: Transaction[] = [];

    // Adjudication happened ~2 years ago for GR-008
    if (groupForPlan4) {
         const adjudicationAmount = groupForPlan4.capital;
         balance += adjudicationAmount;
         transactions.push({
             id: 'tx-adj',
             date: format(subDays(today, 30 * 23), 'dd/MM/yyyy'), // 23 months ago
             type: 'Adjudicación',
             amount: adjudicationAmount,
             description: `Capital Grupo ${groupForPlan4.id}`
         });

        // Generate 24 fee payments for GR-008
        const plan = allPlans[groupForPlan4.id];
        if (plan) {
            for (let i = 0; i < 24; i++) {
                const fee = plan.payments[i];
                balance -= fee.total;
                transactions.push({
                    id: `tx-fee-${i}`,
                    date: format(subDays(today, 30 * (23-i)), 'dd/MM/yyyy'),
                    type: 'Pago de Cuota',
                    amount: -fee.total,
                    description: `Cuota #${fee.feeNumber} - Grupo ${groupForPlan4.id}`
                });
            }
        }
    }
    
    // Add some recent generic transactions
    balance += 2000;
    transactions.push({ id: 'tx-2', date: format(subDays(today, 5), 'dd/MM/yyyy'), type: 'Depósito', amount: 2000.00, description: 'Transferencia bancaria' });
    
    balance -= 50;
    transactions.push({ id: 'tx-3', date: format(subDays(today, 15), 'dd/MM/yyyy'), type: 'Comisión', amount: -50.00, description: 'Comisión de subasta - Plan #23' });


    return transactions.sort((a, b) => new Date(b.date.split('/').reverse().join('-')).getTime() - new Date(a.date.split('/').reverse().join('-')).getTime());
};

export const getCurrentUser = (): User => {
    const transactions = generateTransactions();
    const balance = transactions.reduce((acc, tx) => acc + tx.amount, 0);

    return {
        id: 'user-123',
        name: 'Juan Perez',
        avatarUrl: '/avatars/01.png',
        wallet: {
            balance: balance,
            transactions: transactions,
            autoDebit: {
                enabled: true,
                paymentMethod: 'wallet',
            }
        }
    };
};
