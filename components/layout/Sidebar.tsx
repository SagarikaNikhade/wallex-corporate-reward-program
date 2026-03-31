'use client';

import React, { useState } from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
  Divider,
  IconButton,
  Avatar,
  Tooltip,
  Collapse,
} from '@mui/material';
import {
  Menu as MenuIcon,
  ChevronLeft as ChevronLeftIcon,
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  AccountBalanceWallet as WalletIcon,
  Star as StarIcon,
  Assessment as AssessmentIcon,
  Security as SecurityIcon,
  Settings as SettingsIcon,
  Notifications as NotificationsIcon,
  Business as BusinessIcon,
  Assignment as AssignmentIcon,
  ExpandLess,
  ExpandMore,
  Logout as LogoutIcon,
  CardGiftcard as GiftIcon,
  EmojiEvents as TrophyIcon,
} from '@mui/icons-material';
import { useUser } from '@/contexts/UserContext';
import ProtectedMenuItem from '@/components/common/ProtectedMenuItem';
import { useRouter } from 'next/navigation';

interface SidebarProps {
  open: boolean;
  onToggle: () => void;
  collapsed?: boolean;
  onMobileClose?: () => void;
}

interface MenuItem {
  text: string;
  icon: React.ReactNode;
  path: string;
  module: string;
  action: string;
  children?: MenuItem[];
}

const Sidebar: React.FC<SidebarProps> = ({
  open,
  onToggle,
  collapsed = false,
  onMobileClose,
}) => {
  const { user, logout, hasPermission } = useUser();
  const router = useRouter();
  const [openSubmenus, setOpenSubmenus] = useState<Record<string, boolean>>({});

  // Define all menu items with their required permissions
  const menuItems: MenuItem[] = [
    {
      text: 'Dashboard',
      icon: <DashboardIcon />,
      path: '/dashboard/corporate',
      module: 'dashboard',
      action: 'view',
    },
    {
      text: 'Employees',
      icon: <PeopleIcon />,
      path: '/employees',
      module: 'employees',
      action: 'view',
      children: [
        {
          text: 'All Employees',
          icon: <PeopleIcon />,
          path: '/dashboard/corporate/employee',
          module: 'employees',
          action: 'view',
        },
        {
          text: 'Departments',
          icon: <BusinessIcon />,
          path: '/dashboard/corporate/departments',
          module: 'departments',
          action: 'view',
        },
        {
          text: 'Designations',
          icon: <AssignmentIcon />,
          path: '/dashboard/corporate/designations',
          module: 'designations',
          action: 'view',
        },
        {
          text: 'Benefit Policy',
          icon: <AssignmentIcon />,
          path: '/dashboard/corporate/benefitPolicy',
          module: 'benefitpolicy',
          action: 'view',
        },
      ],
    },
    {
      text: 'Recognition & Rewards',
      icon: <GiftIcon />,
      path: '/recognition',
      module: 'recognitions',
      action: 'view',
      children: [
        {
          text: 'Recognition Feed',
          icon: <StarIcon />,
          path: '/dashboard/corporate/recognition/feed',
          module: 'recognitions',
          action: 'view',
        },
        {
          text: 'Send Recognition',
          icon: <GiftIcon />,
          path: '/dashboard/corporate/recognition/send',
          module: 'recognitions',
          action: 'send',
        },
        {
          text: 'Categories',
          icon: <AssignmentIcon />,
          path: '/dashboard/corporate/recognition/categories',
          module: 'recognitions',
          action: 'manage_categories',
        },
        {
          text: 'Leaderboard',
          icon: <TrophyIcon />,
          path: '/dashboard/corporate/recognition/leaderboard',
          module: 'recognitions',
          action: 'view',
        },
        // {
        //   text: 'Reports',
        //   icon: <AssessmentIcon />,
        //   path: '/dashboard/corporate/recognition/reports',
        //   module: 'reports',
        //   action: 'view',
        // },
      ],
    },
    {
      text: 'Wallet',
      icon: <WalletIcon />,
      path: '/dashboard/corporate/wallet',
      module: 'wallet',
      action: 'view',
      children: [
        {
          text: 'Overview',
          icon: <WalletIcon />,
          path: '/dashboard/corporate/wallet',
          module: 'wallet',
          action: 'view',
        },
        {
          text: 'Transactions',
          icon: <AssessmentIcon />,
          path: '/dashboard/corporate/wallet/transactions',
          module: 'wallet',
          action: 'view_transactions',
        },
        {
          text: 'Add Funds',
          icon: <StarIcon />,
          path: '/dashboard/corporate/wallet/add',
          module: 'wallet',
          action: 'add_funds',
        },
      ],
    },
    {
      text: 'Role Management',
      icon: <SecurityIcon />,
      path: '/dashboard/corporate/role',
      module: 'roles',
      action: 'view',
    },
    {
      text: 'Notifications',
      icon: <NotificationsIcon />,
      path: '/dashboard/corporate/notifications',
      module: 'notifications',
      action: 'view',
    },
    {
      text: 'Settings',
      icon: <SettingsIcon />,
      path: '/dashboard/corporate/settings',
      module: 'settings',
      action: 'view',
    },
  ];

  // Filter menu items based on user permissions
  const getVisibleMenuItems = (items: MenuItem[]): MenuItem[] => {
    return items.filter(item => {
      // Check if user has permission for this menu item
      const hasMainPermission = hasPermission(item.module, item.action);
      
      // If has children, filter them too
      if (item.children) {
        const visibleChildren = getVisibleMenuItems(item.children);
        item.children = visibleChildren;
        
        // Show parent if it has any visible children OR if user has direct permission
        return visibleChildren.length > 0 || hasMainPermission;
      }
      
      return hasMainPermission;
    });
  };

  const visibleMenuItems = getVisibleMenuItems(menuItems);

  const handleSubmenuToggle = (text: string) => {
    setOpenSubmenus(prev => ({ ...prev, [text]: !prev[text] }));
  };

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const handleMenuItemClick = () => {
    if (onMobileClose) {
      onMobileClose();
    }
  };

  // Render menu items recursively
  const renderMenuItems = (items: MenuItem[], level = 0) => {
    return items.map((item) => {
      const hasChildren = item.children && item.children.length > 0;
      const isOpen = openSubmenus[item.text];

      if (hasChildren) {
        return (
          <React.Fragment key={item.text}>
            <ListItem disablePadding sx={{ display: 'block' }}>
              <ListItemButton
                onClick={() => handleSubmenuToggle(item.text)}
                sx={{
                  borderRadius: 1,
                  mx: 1,
                  mb: 0.5,
                  pl: level > 0 ? 4 : 2,
                }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText primary={item.text} />
                {isOpen ? <ExpandLess /> : <ExpandMore />}
              </ListItemButton>
            </ListItem>
            <Collapse in={isOpen} timeout="auto" unmountOnExit>
              <List component="div" disablePadding>
                {renderMenuItems(item.children!, level + 1)}
              </List>
            </Collapse>
          </React.Fragment>
        );
      }

      // If collapsed mode, use ProtectedMenuItem with tooltip
      if (collapsed) {
        return (
          <ProtectedMenuItem
            key={item.text}
            module={item.module}
            action={item.action}
            icon={item.icon}
            text={item.text}
            path={item.path}
            collapsed={true}
            onClick={handleMenuItemClick}
          />
        );
      }

      return (
        <ListItem key={item.text} disablePadding>
          <ListItemButton
            onClick={() => {
              router.push(item.path);
              handleMenuItemClick();
            }}
            sx={{
              borderRadius: 1,
              mx: 1,
              mb: 0.5,
              pl: level > 0 ? 4 : 2,
            }}
          >
            <ListItemIcon sx={{ minWidth: 40 }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItemButton>
        </ListItem>
      );
    });
  };

  const drawerWidth = collapsed ? 72 : 280;

  return (
    <Drawer
      variant="permanent"
      open={open}
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          transition: (theme) =>
            theme.transitions.create('width', {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.enteringScreen,
            }),
          overflowX: 'hidden',
          bgcolor: 'background.paper',
          borderRight: '1px solid',
          borderColor: 'divider',
        },
      }}
    >
      {/* Logo Section */}
      <Box
        sx={{
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: collapsed ? 'center' : 'space-between',
          px: collapsed ? 0 : 2,
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        {!collapsed && (
          <>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32 }}>
                <StarIcon sx={{ fontSize: 18 }} />
              </Avatar>
              <Typography variant="h6" fontWeight="bold">
                Wallex
              </Typography>
            </Box>
            <IconButton onClick={onToggle} size="small">
              <ChevronLeftIcon />
            </IconButton>
          </>
        )}
        {collapsed && (
          <IconButton onClick={onToggle} size="small">
            <MenuIcon />
          </IconButton>
        )}
      </Box>

      {/* User Info Section */}
      {!collapsed && user && (
        <Box
          sx={{
            p: 2,
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            borderBottom: '1px solid',
            borderColor: 'divider',
          }}
        >
          <Avatar
            src={user.avatar}
            sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}
          >
            {user.name?.charAt(0) || 'U'}
          </Avatar>
          <Box sx={{ flex: 1, overflow: 'hidden' }}>
            <Typography variant="body2" fontWeight={600} noWrap>
              {user.name || user.companyName || 'User'}
            </Typography>
            <Typography variant="caption" color="text.secondary" noWrap>
              {user.accessRole || user.role || 'Corporate Admin'}
            </Typography>
          </Box>
        </Box>
      )}

      {collapsed && user && (
        <Tooltip title={user.name || 'User'} placement="right">
          <Box sx={{ p: 2, display: 'flex', justifyContent: 'center' }}>
            <Avatar sx={{ bgcolor: 'primary.main' }}>
              {user.name?.charAt(0) || 'U'}
            </Avatar>
          </Box>
        </Tooltip>
      )}

      {/* Navigation Menu */}
      <List sx={{ flex: 1, py: 1, overflowY: 'auto' }}>
        {visibleMenuItems.length > 0 ? (
          renderMenuItems(visibleMenuItems)
        ) : (
          !collapsed && (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Typography variant="body2" color="text.secondary">
                No menu items available
              </Typography>
            </Box>
          )
        )}
      </List>

      <Divider />

      {/* Logout Button */}
      <List sx={{ pb: 2 }}>
        {!collapsed ? (
          <ListItem disablePadding>
            <ListItemButton
              onClick={handleLogout}
              sx={{
                borderRadius: 1,
                mx: 1,
                color: 'error.main',
                '&:hover': {
                  bgcolor: 'error.light',
                  color: 'error.dark',
                },
              }}
            >
              <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>
                <LogoutIcon />
              </ListItemIcon>
              <ListItemText primary="Logout" />
            </ListItemButton>
          </ListItem>
        ) : (
          <Tooltip title="Logout" placement="right">
            <ListItem disablePadding sx={{ justifyContent: 'center' }}>
              <ListItemButton
                onClick={handleLogout}
                sx={{
                  justifyContent: 'center',
                  borderRadius: 1,
                  mx: 1,
                  color: 'error.main',
                }}
              >
                <ListItemIcon sx={{ justifyContent: 'center', color: 'inherit' }}>
                  <LogoutIcon />
                </ListItemIcon>
              </ListItemButton>
            </ListItem>
          </Tooltip>
        )}
      </List>
    </Drawer>
  );
};

export default Sidebar;