
export enum ServiceCategory {
  CLEANING = 'Cleaning',
  ELECTRICIAN = 'Electrician',
  FRIDGE_AC = 'Fridge & AC',
  PLUMBER = 'Plumber',
  GAS_STOVE = 'Gas & Stove',
  PEST_CONTROL = 'Pest Control'
}

export enum UserRole {
  CUSTOMER = 'CUSTOMER',
  MAMA = 'MAMA'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  avatar: string;
  phone?: string;
  bio?: string;
  tier?: string;
  totalWorks?: number;
  rating?: number;
}

export type JobStatus = 'open' | 'pending-acceptance' | 'pending-payment' | 'in-progress' | 'completed' | 'disputed' | 'cancelled';
export type BidStatus = 'pending' | 'accepted' | 'rejected';

export interface ServiceDetail {
  id: string;
  name: string;
  category: ServiceCategory;
  price: number;
  description: string;
  icon: string;
}

export interface Booking {
  id: string;
  serviceId: string;
  serviceName: string;
  category: ServiceCategory;
  customerId: string;
  customerName: string;
  mamaId?: string;
  mamaName?: string;
  status: JobStatus;
  scheduledAt: string;
  location: string;
  amount: number;
  unlockedContact?: {
    phone: string;
    address: string;
  };
  workflowType: 'DIRECT' | 'MARKETPLACE';
  disputeDeadline?: string;
}

export interface MarketplaceJob {
  id: string;
  title: string;
  description: string;
  category: ServiceCategory;
  customerId: string;
  customerName?: string;
  budget: number;
  image?: string;
  createdAt: string;
  status: JobStatus;
  selectedMamaId?: string;
  selectedBidId?: string;
  unlockedContact?: {
    phone: string;
    address: string;
  };
  disputeDeadline?: string;
}

export interface MarketplaceBid {
  id: string;
  jobId: string;
  mamaId: string;
  mamaName: string;
  price: number;
  eta: string;
  note: string;
  createdAt: string;
  status: BidStatus;
}

export interface MamaWallet {
  balance: number;
  totalWithdrawn: number;
  pendingPayout: number;
  transactions: Array<{
    id: string;
    amount: number;
    type: 'credit' | 'debit';
    description: string;
    date: string;
  }>;
}

export interface MamaProfile {
  id: string;
  name: string;
  rating: number;
  completedJobs: number;
  skills: ServiceCategory[];
  isVerified: boolean;
  online: boolean;
  wallet: MamaWallet;
  activeJobLimit: number;
  hasPremiumSubscription: boolean;
}
