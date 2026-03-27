import {
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  Business as BusinessIcon,
  Assignment as AssignmentIcon,
  Payment as PaymentIcon,
  Receipt as ReceiptIcon,
  Settings as SettingsIcon,
  Notifications as NotificationsIcon,
  Report as ReportIcon,
  CalendarToday as CalendarIcon,
  Description as DescriptionIcon,
  Help as HelpIcon,
  Store as StoreIcon,
  ShoppingCart as CartIcon,
  TrendingUp as TrendingIcon,
  Assessment as AssessmentIcon,
  PersonAdd as PersonAddIcon,
  Work as WorkIcon,
  LocalOffer as OfferIcon,
  Timeline as TimelineIcon,
  Message as MessageIcon,
} from '@mui/icons-material';
import { Plus, Tag } from 'lucide-react';

export interface NavItem {
  title: string;
  path: string;
  icon: React.ElementType;
  badge?: number;
  children?: NavItem[];
  permission?: string[];
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

// Corporate Navigation
export const corporateNavigation: NavSection[] = [
  {
    title: 'MAIN',
    items: [
      {
        title: 'Dashboard',
        path: '/dashboard/corporate',
        icon: DashboardIcon,
      },
      {
        title: 'Analytics',
        path: '/dashboard/corporate/analytics',
        icon: TrendingIcon,
      },
    ],
  },
  {
    title: 'MANAGEMENT',
    items: [
      {
        title: 'Employees',
        path: '/dashboard/corporate/employees',
        icon: PeopleIcon,
        children: [
          {
            title: 'All Employees',
            path: '/dashboard/corporate/employees',
            icon: PeopleIcon,
          },
          {
            title: 'Add Employee',
            path: '/dashboard/corporate/employees/add',
            icon: PersonAddIcon,
          },
          {
            title: 'Departments',
            path: '/dashboard/corporate/departments',
            icon: BusinessIcon,
          },
        ],
      },
      // {
      //   title: 'Rewards & Recognition',
      //   path: '/dashboard/corporate/rewards',
      //   icon: AssignmentIcon,
      //   children: [
      //     {
      //       title: 'All Rewards',
      //       path: '/dashboard/corporate/rewards',
      //       icon: AssignmentIcon,
      //     },
      //     {
      //       title: 'Create Reward',
      //       path: '/dashboard/corporate/rewards/create',
      //       icon: Plus,
      //     },
      //     {
      //       title: 'Categories',
      //       path: '/dashboard/corporate/rewards/categories',
      //       icon: Tag,
      //     },
      //   ],
      // },
      {
        title: 'Payroll',
        path: '/dashboard/corporate/payroll',
        icon: PaymentIcon,
      },
      {
        title: 'Expenses',
        path: '/dashboard/corporate/expenses',
        icon: ReceiptIcon,
      },
      {
        title: 'Attendance',
        path: '/dashboard/corporate/attendance',
        icon: CalendarIcon,
      },
      {
        title: 'Reports',
        path: '/dashboard/corporate/reports',
        icon: ReportIcon,
        children: [
          {
            title: 'Employee Reports',
            path: '/dashboard/corporate/reports/employees',
            icon: AssessmentIcon,
          },
          {
            title: 'Financial Reports',
            path: '/dashboard/corporate/reports/financial',
            icon: TimelineIcon,
          },
        ],
      },
    ],
  },
  {
    title: 'COMMUNICATION',
    items: [
      {
        title: 'Announcements',
        path: '/dashboard/corporate/announcements',
        icon: NotificationsIcon,
      },
      {
        title: 'Messages',
        path: '/dashboard/corporate/messages',
        icon: MessageIcon,
        badge: 3,
      },
    ],
  },
  {
    title: 'SETTINGS',
    items: [
      {
        title: 'Company Settings',
        path: '/dashboard/corporate/settings',
        icon: SettingsIcon,
      },
      {
        title: 'Help & Support',
        path: '/dashboard/corporate/support',
        icon: HelpIcon,
      },
    ],
  },
];

// Employee Navigation
export const employeeNavigation: NavSection[] = [
  {
    title: 'MAIN',
    items: [
      {
        title: 'Dashboard',
        path: '/dashboard/employee',
        icon: DashboardIcon,
      },
      {
        title: 'My Performance',
        path: '/dashboard/employee/performance',
        icon: TrendingIcon,
      },
    ],
  },
  {
    title: 'REWARDS',
    items: [
      {
        title: 'My Rewards',
        path: '/dashboard/employee/rewards',
        icon: AssignmentIcon,
        badge: 2,
      },
      {
        title: 'Reward Store',
        path: '/dashboard/employee/store',
        icon: StoreIcon,
      },
      {
        title: 'My Cart',
        path: '/dashboard/employee/cart',
        icon: CartIcon,
        badge: 1,
      },
      {
        title: 'Redemption History',
        path: '/dashboard/employee/history',
        icon: ReceiptIcon,
      },
    ],
  },
  {
    title: 'WORK',
    items: [
      {
        title: 'My Tasks',
        path: '/dashboard/employee/tasks',
        icon: WorkIcon,
        badge: 5,
      },
      {
        title: 'Attendance',
        path: '/dashboard/employee/attendance',
        icon: CalendarIcon,
      },
      {
        title: 'Leave Requests',
        path: '/dashboard/employee/leaves',
        icon: DescriptionIcon,
      },
      {
        title: 'My Team',
        path: '/dashboard/employee/team',
        icon: PeopleIcon,
      },
    ],
  },
  {
    title: 'COMMUNICATION',
    items: [
      {
        title: 'Announcements',
        path: '/dashboard/employee/announcements',
        icon: NotificationsIcon,
        badge: 1,
      },
      {
        title: 'Messages',
        path: '/dashboard/employee/messages',
        icon: MessageIcon,
        badge: 2,
      },
    ],
  },
  {
    title: 'ACCOUNT',
    items: [
      {
        title: 'Profile',
        path: '/dashboard/employee/profile',
        icon: PeopleIcon,
      },
      {
        title: 'Settings',
        path: '/dashboard/employee/settings',
        icon: SettingsIcon,
      },
      {
        title: 'Help',
        path: '/dashboard/employee/help',
        icon: HelpIcon,
      },
    ],
  },
];

// Get navigation based on role
export const getNavigation = (role: string | null): NavSection[] => {
  if (role === 'corporate') {
    return corporateNavigation;
  }
  if (role === 'employee') {
    return employeeNavigation;
  }
  return [];
};