
import type { Group, UserPlan, FeePayment, AdjudicationHistory, AuctionPlan, User, Transaction } from './definitions';
import { format, addMonths, subDays, addDays, differenceInMonths, parse, isValid, startOfMonth } from 'date-fns';
import { es } from 'date-fns/locale';

// MOCK DATA GENERATION

export function generatePayments(term: number, capital: number, paidCount: number, overdueCount: number = 0): FeePayment[] {
    const alicuota = capital / term;
    return Array.from({ length: term }, (_, i) => {
        const feeNumber = i + 1;
        const date = format(addMonths(startOfMonth(new Date()), i - paidCount - overdueCount + 1), 'dd/MM/yyyy');
        
        let status: FeePayment['status'] = 'Pendiente';
        if (i < paidCount) {
            status = 'Pagado';
        } else if (i < paidCount + overdueCount) {
            status = 'Vencido';
        }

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
    
    const adjudicatedMembers = new Set<number>();
    const history: AdjudicationHistory[] = [];

    for (let i = 0; i < months; i++) {
        const monthDate = addMonths(startDate, i);
        const availableMembers = Array.from({ length: totalMembers }, (_, k) => k + 1)
                                      .filter(memberId => !adjudicatedMembers.has(memberId));

        if (availableMembers.length < 2) break; // Not enough members to pick two distinct winners

        // Helper to pick a random unique member
        const pickRandom = (from: number[]): number => {
            const index = Math.floor(Math.random() * from.length);
            return from.splice(index, 1)[0];
        };

        const currentAvailable = [...availableMembers];
        
        const lotteryWinner = pickRandom(currentAvailable);
        const bidWinner = pickRandom(currentAvailable);
        
        // Substitutes are picked from the remaining pool for simplicity in this mock
        const lotterySubstitute1 = pickRandom(currentAvailable) || lotteryWinner;
        const lotterySubstitute2 = pickRandom(currentAvailable) || lotteryWinner;
        const bidSubstitute = pickRandom(currentAvailable) || bidWinner;

        history.push({
            month: format(monthDate, 'MMMM yyyy', { locale: es }).toLowerCase(),
            lotteryWinner,
            lotterySubstitute1,
            lotterySubstitute2,
            bidWinner,
            bidSubstitute,
        });

        // Add main winners to the adjudicated list for next month's exclusion
        adjudicatedMembers.add(lotteryWinner);
        adjudicatedMembers.add(bidWinner);
    }
    
    return history;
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
                    members: Math.floor(Math.random() * (totalMembers * 0.3)), // Random progress for open groups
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


// --- User's Plan Examples ---

// 1. A group that is almost full (Pendiente)
const myAlmostFullGroup = allGroups.find(g => g.capital === 10000 && g.term === 36);
if (myAlmostFullGroup) {
    myAlmostFullGroup.status = 'Pendiente';
    myAlmostFullGroup.members = myAlmostFullGroup.totalMembers - 5;
    allPlans[myAlmostFullGroup.id] = { orderId: 21, groupId: myAlmostFullGroup.id, userId: 'user-123', payments: generatePayments(myAlmostFullGroup.term, myAlmostFullGroup.capital, 0) };
}

// 2. A group that is completed (Cerrado)
const myCompletedPlanGroup = allGroups.find(g => g.term === 24 && g.capital === 30000);
if (myCompletedPlanGroup) {
    const paidInstallments = 24;
    myCompletedPlanGroup.status = 'Cerrado';
    myCompletedPlanGroup.members = myCompletedPlanGroup.totalMembers;
    
    // The group must have started (paidInstallments) months ago.
    const groupStartDate = startOfMonth(addMonths(new Date(), -paidInstallments));
    myCompletedPlanGroup.statusDate = format(groupStartDate, 'dd/MM/yyyy'); 
    
    myCompletedPlanGroup.adjudicationHistory = generateAdjudicationHistory(myCompletedPlanGroup.statusDate, paidInstallments, myCompletedPlanGroup.totalMembers);
    
    const planPayments = generatePayments(myCompletedPlanGroup.term, myCompletedPlanGroup.capital, paidInstallments);
    allPlans[myCompletedPlanGroup.id] = { 
        orderId: 5, 
        groupId: myCompletedPlanGroup.id, 
        userId: 'user-123', 
        payments: planPayments,
    };
}

// 3. An active group for the user, with some progress.
const myActiveGroup = allGroups.find(g => g.capital === 50000 && g.term === 60);
if (myActiveGroup) {
    const paidInstallments = 4; // 4 paid, 1 overdue
    const overdueInstallments = 1;
    myActiveGroup.status = 'Activo';
    myActiveGroup.members = myActiveGroup.totalMembers;
    const groupStartDate = startOfMonth(addMonths(new Date(), - (paidInstallments + overdueInstallments)));
    myActiveGroup.statusDate = format(groupStartDate, 'dd/MM/yyyy');
    myActiveGroup.adjudicationHistory = generateAdjudicationHistory(myActiveGroup.statusDate, paidInstallments + overdueInstallments, myActiveGroup.totalMembers);

    allPlans[myActiveGroup.id] = {
        orderId: 42,
        groupId: myActiveGroup.id,
        userId: 'user-123',
        payments: generatePayments(myActiveGroup.term, myActiveGroup.capital, paidInstallments, overdueInstallments),
    };
}


// --- Generic Mock Data ---

export const mockUsers: User[] = [
    { id: 'user-abc', name: 'Vendedor Anónimo 1', avatarUrl: '', wallet: { balance: 0, transactions: [], autoDebit: { enabled: true, paymentMethod: 'wallet' } } },
    { id: 'user-def', name: 'Vendedor Anónimo 2', avatarUrl: '', wallet: { balance: 0, transactions: [], autoDebit: { enabled: true, paymentMethod: 'wallet' } }, hasDefaultedOnBid: true },
    { id: 'user-ghi', name: 'Vendedor Anónimo 3', avatarUrl: '', wallet: { balance: 0, transactions: [], autoDebit: { enabled: true, paymentMethod: 'wallet' } } },
];


// --- Mock Auction Data ---
export const auctionPlans: AuctionPlan[] = [];

// Auction 1: Adjudicated plan
const groupForAuction1 = allGroups.find(g => g.capital === 40000 && g.term === 48);
if (groupForAuction1) {
    const monthsSinceStart = 2; // Simulate 2 months passed
    groupForAuction1.status = 'Activo';
    groupForAuction1.statusDate = format(startOfMonth(addMonths(new Date(), -monthsSinceStart)), 'dd/MM/yyyy');
    groupForAuction1.adjudicationHistory = generateAdjudicationHistory(groupForAuction1.statusDate, monthsSinceStart, groupForAuction1.totalMembers);
    
    const mockPlanForAuction: UserPlan = {
        orderId: 10,
        groupId: groupForAuction1.id,
        userId: 'user-abc',
        payments: generatePayments(groupForAuction1.term, groupForAuction1.capital, monthsSinceStart),
        adjudicationStatus: 'Adjudicado',
        adjudicationMethod: 'Sorteo',
        adjudicationDate: format(addMonths(parse(groupForAuction1.statusDate, 'dd/MM/yyyy', new Date()), 1), 'dd/MM/yyyy'),
    };
    
    auctionPlans.push({
        id: 'AUC-001',
        plan: mockPlanForAuction,
        group: groupForAuction1,
        sellerId: mockUsers[0].id,
        minPrice: 12000,
        maxPrice: 40000,
        currentBid: 14500,
        bidders: 8,
        endDate: addDays(new Date(), 1)
    });
}

// Auction 2: Non-adjudicated plan
const groupForAuction2 = allGroups.find(g => g.capital === 25000 && g.term === 60);
if (groupForAuction2) {
    const monthsSinceStart = 5;
    groupForAuction2.status = 'Activo';
    groupForAuction2.statusDate = format(startOfMonth(addMonths(new Date(), -monthsSinceStart)), 'dd/MM/yyyy');
    groupForAuction2.adjudicationHistory = generateAdjudicationHistory(groupForAuction2.statusDate, monthsSinceStart, groupForAuction2.totalMembers);
    
    const mockPlanForAuction: UserPlan = { 
        orderId: 88, 
        groupId: groupForAuction2.id, 
        userId: 'user-def', 
        payments: generatePayments(groupForAuction2.term, groupForAuction2.capital, monthsSinceStart) 
    };

    auctionPlans.push({
        id: 'AUC-002',
        plan: mockPlanForAuction,
        group: groupForAuction2,
        sellerId: mockUsers[1].id,
        minPrice: 8000,
        maxPrice: 60000,
        currentBid: 9200,
        bidders: 5,
        endDate: addDays(new Date(), 2)
    });
}

// Auction 3: Plan with 0 bidders
const groupForAuction3 = allGroups.find(g => g.capital === 15000 && g.term === 24);
if (groupForAuction3) {
    const monthsSinceStart = 1;
    groupForAuction3.status = 'Activo';
    groupForAuction3.statusDate = format(startOfMonth(addMonths(new Date(), -monthsSinceStart)), 'dd/MM/yyyy');
    groupForAuction3.adjudicationHistory = generateAdjudicationHistory(groupForAuction3.statusDate, monthsSinceStart, groupForAuction3.totalMembers);
    
    const mockPlanForAuction: UserPlan = { 
        orderId: 23, 
        groupId: groupForAuction3.id, 
        userId: 'user-ghi', 
        payments: generatePayments(groupForAuction3.term, groupForAuction3.capital, monthsSinceStart) 
    };
    
     auctionPlans.push({
        id: 'AUC-003',
        plan: mockPlanForAuction,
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
    let balance = 0; // Start with 0 balance
    const today = new Date();
    const transactions: Transaction[] = [];

    // Initial deposit
    const initialDeposit = 35000;
    balance += initialDeposit;
    transactions.push({
        id: 'tx-init',
        date: format(subDays(today, 30 * 24), 'dd/MM/yyyy'),
        type: 'Depósito',
        amount: initialDeposit,
        description: 'Depósito inicial'
    });

    if (myCompletedPlanGroup) {
         const adjudicationAmount = myCompletedPlanGroup.capital;
         balance += adjudicationAmount;
         transactions.push({
             id: 'tx-adj',
             date: format(subDays(today, 30 * 23), 'dd/MM/yyyy'),
             type: 'Adjudicación',
             amount: adjudicationAmount,
             description: `Capital Grupo ${myCompletedPlanGroup.id}`
         });

        const plan = allPlans[myCompletedPlanGroup.id];
        if (plan) {
            for (let i = 0; i < 24; i++) {
                const fee = plan.payments[i];
                if (balance >= fee.total) {
                    balance -= fee.total;
                    transactions.push({
                        id: `tx-fee-completed-${i}`,
                        date: format(subDays(today, 30 * (23-i)), 'dd/MM/yyyy'),
                        type: 'Pago de Cuota',
                        amount: -fee.total,
                        description: `Cuota #${fee.feeNumber} - Grupo ${myCompletedPlanGroup.id}`
                    });
                }
            }
        }
    }
    
    // Process fees for the active group
    if (myActiveGroup) {
        const plan = allPlans[myActiveGroup.id];
        if (plan) {
            const feesToProcess = plan.payments.filter(p => p.status !== 'Pendiente');
            for (const fee of feesToProcess) {
                if (balance >= fee.total) {
                    balance -= fee.total;
                    transactions.push({
                        id: `tx-fee-active-${fee.feeNumber}`,
                        date: fee.date,
                        type: 'Pago de Cuota',
                        amount: -fee.total,
                        description: `Cuota #${fee.feeNumber} - Grupo ${myActiveGroup.id}`
                    });
                } else {
                    // Not enough balance, simulate a deposit to cover it
                    const needed = fee.total - balance;
                    const depositAmount = Math.ceil(needed / 100) * 100; // Round up to nearest 100
                    balance += depositAmount;
                    transactions.push({
                        id: `tx-dep-${fee.feeNumber}`,
                        date: format(subDays(parse(fee.date, 'dd/MM/yyyy', new Date()), 1), 'dd/MM/yyyy'),
                        type: 'Depósito',
                        amount: depositAmount,
                        description: 'Depósito para cubrir cuota'
                    });
                    
                    // Now pay the fee
                    balance -= fee.total;
                    transactions.push({
                        id: `tx-fee-active-${fee.feeNumber}`,
                        date: fee.date,
                        type: 'Pago de Cuota',
                        amount: -fee.total,
                        description: `Cuota #${fee.feeNumber} - Grupo ${myActiveGroup.id}`
                    });
                }
            }
        }
    }
    
    // Add some recent generic transactions
    const depositAmount = 2000;
    balance += depositAmount;
    transactions.push({ id: 'tx-2', date: format(subDays(today, 5), 'dd/MM/yyyy'), type: 'Depósito', amount: depositAmount, description: 'Transferencia bancaria' });
    
    const commissionAmount = 50;
    if (balance >= commissionAmount) {
        balance -= commissionAmount;
        transactions.push({ id: 'tx-3', date: format(subDays(today, 15), 'dd/MM/yyyy'), type: 'Comisión', amount: -commissionAmount, description: 'Comisión de subasta - Plan #23' });
    }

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
