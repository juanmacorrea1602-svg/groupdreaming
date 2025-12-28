
import type { Group, UserPlan, FeePayment, AdjudicationHistory, AuctionPlan, User, Transaction } from './definitions';
import { format, addMonths, subDays, addDays, differenceInMonths, parse, isValid, startOfMonth } from 'date-fns';
import { es } from 'date-fns/locale';

// MOCK DATA GENERATION

export function generatePayments(term: number, capital: number, paidCount: number): FeePayment[] {
    const alicuota = capital / term;
    return Array.from({ length: term }, (_, i) => {
        const feeNumber = i + 1;
        const date = format(addMonths(startOfMonth(new Date()), i - paidCount + 1), 'dd/MM/yyyy');
        const status = i < paidCount ? 'Pagado' : 'Pendiente';
        
        // Simplified fee calculation for this mock.
        const gastosAdmin = alicuota * 0.1;
        const seguroVida = (capital - (i * alicuota)) * 0.0009;
        const suscripcion = i < term * 0.25 ? (capital * 0.03) / (term * 0.25) : 0;
        const total = alicuota + gastosAdmin + seguroVida + suscripcion;

        return { feeNumber, date, status, alicuota, gastosAdmin, seguroVida, suscripcion, total };
    });
}


export function generateAdjudicationHistory(startDateStr: string, months: number, totalMembers: number): AdjudicationHistory[] {
    const startDate = parse(startDateStr, 'dd/MM/yyyy', new Date());
    if (!isValid(startDate) || months <= 0) return [];
    
    return Array.from({ length: months }, (_, i) => {
        const monthDate = addMonths(startDate, i);
        return {
            month: format(monthDate, 'MMMM yyyy', { locale: es }).toLowerCase(),
            lotteryWinner: Math.floor(Math.random() * totalMembers) + 1,
            lotterySubstitute1: Math.floor(Math.random() * totalMembers) + 1,
            lotterySubstitute2: Math.floor(Math.random() * totalMembers) + 1,
            bidWinner: Math.floor(Math.random() * totalMembers) + 1,
            bidSubstitute: Math.floor(Math.random() * totalMembers) + 1,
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
                const totalMembers = term * 2;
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
export const allPlans: { [key: string]: UserPlan } = {};

// Find groups for user plans from the generated list
const myOpenGroup = allGroups.find(g => g.capital === 20000 && g.term === 48);
if (myOpenGroup) {
    allPlans[myOpenGroup.id] = { orderId: 15, groupId: myOpenGroup.id, userId: 'user-123', payments: generatePayments(myOpenGroup.term, myOpenGroup.capital, 0) };
}

const myAlmostFullGroup = allGroups.find(g => g.capital === 10000 && g.term === 36);
if (myAlmostFullGroup) {
    myAlmostFullGroup.status = 'Pendiente';
    myAlmostFullGroup.members = myAlmostFullGroup.totalMembers - 5;
    allPlans[myAlmostFullGroup.id] = { orderId: 21, groupId: myAlmostFullGroup.id, userId: 'user-123', payments: generatePayments(myAlmostFullGroup.term, myAlmostFullGroup.capital, 0) };
}

// Find a completed group for the user
const myCompletedPlanGroup = allGroups.find(g => g.term === 24 && g.capital === 30000);
if (myCompletedPlanGroup) {
    const paidInstallments = 24;
    myCompletedPlanGroup.status = 'Cerrado';
    // The group started (paidInstallments) months before the start of the current month
    const groupStartDate = startOfMonth(addMonths(new Date(), -paidInstallments));
    myCompletedPlanGroup.statusDate = format(groupStartDate, 'dd/MM/yyyy'); 
    
    myCompletedPlanGroup.adjudicationHistory = generateAdjudicationHistory(myCompletedPlanGroup.statusDate, paidInstallments, myCompletedPlanGroup.totalMembers);
    
    myCompletedPlanGroup.members = myCompletedPlanGroup.totalMembers;

    const planPayments = generatePayments(myCompletedPlanGroup.term, myCompletedPlanGroup.capital, paidInstallments);
    allPlans[myCompletedPlanGroup.id] = { 
        orderId: 5, 
        groupId: myCompletedPlanGroup.id, 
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
    groupForAuction1.adjudicationHistory = generateAdjudicationHistory(groupForAuction1.statusDate, monthsSinceStart, groupForAuction1.totalMembers);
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
    groupForAuction2.adjudicationHistory = generateAdjudicationHistory(groupForAuction2.statusDate, monthsSinceStart, groupForAuction2.totalMembers);
    mockPlansForAuction[groupForAuction2.id] = { orderId: 88, groupId: groupForAuction2.id, userId: 'user-def', payments: generatePayments(groupForAuction2.term, groupForAuction2.capital, monthsSinceStart) };
}
if (groupForAuction3) {
    const monthsSinceStart = 1;
    groupForAuction3.status = 'Activo';
    groupForAuction3.statusDate = format(subDays(new Date(), 30 * monthsSinceStart), 'dd/MM/yyyy');
    groupForAuction3.adjudicationHistory = generateAdjudicationHistory(groupForAuction3.statusDate, monthsSinceStart, groupForAuction3.totalMembers);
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

    // Adjudication happened ~2 years ago for the completed plan
    if (myCompletedPlanGroup) {
         const adjudicationAmount = myCompletedPlanGroup.capital;
         balance += adjudicationAmount;
         transactions.push({
             id: 'tx-adj',
             date: format(subDays(today, 30 * 23), 'dd/MM/yyyy'), // 23 months ago
             type: 'Adjudicación',
             amount: adjudicationAmount,
             description: `Capital Grupo ${myCompletedPlanGroup.id}`
         });

        // Generate 24 fee payments for the completed group
        const plan = allPlans[myCompletedPlanGroup.id];
        if (plan) {
            for (let i = 0; i < 24; i++) {
                const fee = plan.payments[i];
                balance -= fee.total;
                transactions.push({
                    id: `tx-fee-${i}`,
                    date: format(subDays(today, 30 * (23-i)), 'dd/MM/yyyy'),
                    type: 'Pago de Cuota',
                    amount: -fee.total,
                    description: `Cuota #${fee.feeNumber} - Grupo ${myCompletedPlanGroup.id}`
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
