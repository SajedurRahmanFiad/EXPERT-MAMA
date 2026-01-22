
import { ServiceCategory, ServiceDetail } from './types';

export const SERVICES: ServiceDetail[] = [
  {
    id: 'c1',
    name: 'Full Home Deep Cleaning',
    category: ServiceCategory.CLEANING,
    price: 3500,
    description: 'Complete sterilization and deep scrubbing of all rooms.',
    icon: 'fas fa-broom'
  },
  {
    id: 'e1',
    name: 'Electrical Circuit Fix',
    category: ServiceCategory.ELECTRICIAN,
    price: 800,
    description: 'Expert diagnostics and repair of short circuits and wiring.',
    icon: 'fas fa-bolt'
  },
  {
    id: 'a1',
    name: 'AC Master Service',
    category: ServiceCategory.FRIDGE_AC,
    price: 2200,
    description: 'Gas refill, filter cleaning, and full performance check.',
    icon: 'fas fa-snowflake'
  },
  {
    id: 'p1',
    name: 'Emergency Pipe Leak',
    category: ServiceCategory.PLUMBER,
    price: 1200,
    description: 'Fixing leaks, burst pipes, and bathroom fixture repairs.',
    icon: 'fas fa-faucet'
  },
  {
    id: 'g1',
    name: 'Stove Installation',
    category: ServiceCategory.GAS_STOVE,
    price: 1500,
    description: 'Safe installation of gas burners and leak testing.',
    icon: 'fas fa-fire'
  },
  {
    id: 'pc1',
    name: 'Cockroach Extermination',
    category: ServiceCategory.PEST_CONTROL,
    price: 2500,
    description: 'Baiting and chemical spray for long-term protection.',
    icon: 'fas fa-bug'
  }
];

export const MOCK_MAMA: any = {
  id: 'mama_001',
  name: 'Solaiman Kabir',
  rating: 4.9,
  completedJobs: 423,
  skills: [ServiceCategory.ELECTRICIAN, ServiceCategory.FRIDGE_AC],
  isVerified: true,
  online: true,
  earnings: 84500
};
