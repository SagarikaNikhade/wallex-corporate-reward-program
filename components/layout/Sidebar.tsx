'use client';

import React, { useState } from 'react';
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Collapse,
  Avatar,
  IconButton,
  Badge,
  Tooltip,
  useTheme,
  alpha,
} from '@mui/material';
import {
  ExpandLess,
  ExpandMore,
  ChevronLeft,
  ChevronRight,
  Logout,
  Settings,
  Help,
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  Assignment as AssignmentIcon,
} from '@mui/icons-material';
import { useRouter, usePathname } from 'next/navigation';
import { useUser } from '@/contexts/UserContext';

interface NavItem {
  title: string;
  path: string;
  icon: React.ElementType;
  badge?: number;
  children?: NavItem[];
}

interface NavSection {
  title: string;
  items: NavItem[];
}

// Navigation config based on role
const getNavigation = (role: string | null): NavSection[] => {
  if (role === 'corporate') {
    return [
      {
        title: 'MAIN',
        items: [
          { title: 'Dashboard', path: '/dashboard/corporate', icon: DashboardIcon },
          { title: 'Employees', path: '/dashboard/corporate/employee', icon: PeopleIcon },
          { title: 'Rewards', path: '/dashboard/corporate/rewards', icon: AssignmentIcon },
        ],
      },
    ];
  }
  return [
    {
      title: 'MAIN',
      items: [
        { title: 'Dashboard', path: '/dashboard/employee', icon: DashboardIcon },
        { title: 'My Rewards', path: '/dashboard/employee/rewards', icon: AssignmentIcon },
      ],
    },
  ];
};

interface SidebarProps {
  open: boolean;
  onClose: () => void;
  variant?: 'permanent' | 'temporary';
}

export default function Sidebar({ open, onClose, variant = 'permanent' }: SidebarProps) {
  const theme = useTheme(); // Get theme from MUI
  const router = useRouter();
  const pathname = usePathname();
  const { user, userRole, logout } = useUser();
  const [openMenus, setOpenMenus] = useState<string[]>([]);
  const [collapsed, setCollapsed] = useState(false);

  const navigation = getNavigation(user?.userType);

  const handleMenuToggle = (title: string) => {
    setOpenMenus((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]
    );
  };

  const isMenuOpen = (title: string) => openMenus.includes(title);

  const isActive = (path: string) => {
    if (path === '/dashboard/corporate' && pathname === '/dashboard/corporate') return true;
    if (path === '/dashboard/employee' && pathname === '/dashboard/employee') return true;
    return pathname?.startsWith(path);
  };

  const handleNavigation = (path: string) => {
    router.push(path);
    if (variant === 'temporary') onClose();
  };

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const drawerWidth = collapsed ? 80 : 280;

  const renderNavItem = (item: NavItem, level = 0) => {
    const active = isActive(item.path);
    const hasChildren = item.children && item.children.length > 0;
    const isOpen = isMenuOpen(item.title);

    return (
      <Box key={item.title}>
        <ListItem disablePadding sx={{ display: 'block' }}>
          <Tooltip title={collapsed ? item.title : ''} placement="right" arrow>
            <ListItemButton
              onClick={() => {
                if (hasChildren && !collapsed) {
                  handleMenuToggle(item.title);
                } else if (!hasChildren) {
                  handleNavigation(item.path);
                }
              }}
              sx={{
                minHeight: 48,
                justifyContent: collapsed ? 'center' : 'initial',
                px: 2.5,
                mx: 1,
                borderRadius: 2,
                mb: 0.5,
                // Use theme colors for active state
                backgroundColor: active
                  ? alpha(theme.palette.primary.main, 0.12)
                  : 'transparent',
                '&:hover': {
                  backgroundColor: alpha(theme.palette.primary.main, 0.08),
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: collapsed ? 0 : 2,
                  justifyContent: 'center',
                  // Use theme colors for icon
                  color: active 
                    ? theme.palette.primary.main 
                    : theme.palette.text.secondary,
                }}
              >
                {item.badge ? (
                  <Badge badgeContent={item.badge} color="error">
                    <item.icon />
                  </Badge>
                ) : (
                  <item.icon />
                )}
              </ListItemIcon>
              {!collapsed && (
                <>
                  <ListItemText
                    primary={item.title}
                    primaryTypographyProps={{
                      fontSize: 14,
                      fontWeight: active ? 600 : 400,
                      // Use theme colors for text
                      color: active 
                        ? theme.palette.primary.main 
                        : theme.palette.text.primary,
                    }}
                  />
                  {hasChildren && (isOpen ? <ExpandLess /> : <ExpandMore />)}
                </>
              )}
            </ListItemButton>
          </Tooltip>
        </ListItem>
        {hasChildren && !collapsed && (
          <Collapse in={isOpen} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              {item.children?.map((child) => (
                <Box key={child.title} sx={{ pl: 4 }}>
                  {renderNavItem(child, level + 1)}
                </Box>
              ))}
            </List>
          </Collapse>
        )}
      </Box>
    );
  };

  const renderNavSection = (section: NavSection) => (
    <Box key={section.title}>
      {!collapsed && (
        <Typography
          variant="caption"
          sx={{
            px: 3,
            py: 1,
            display: 'block',
            color: theme.palette.text.secondary,
            fontWeight: 600,
            letterSpacing: '0.5px',
          }}
        >
          {section.title}
        </Typography>
      )}
      <List>
        {section.items.map((item) => renderNavItem(item))}
      </List>
    </Box>
  );

  const drawerContent = (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: theme.palette.background.paper,
        borderRight: `1px solid ${theme.palette.divider}`,
      }}
    >
      {/* Logo Section */}
      <Box
        sx={{
          p: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: collapsed ? 'center' : 'space-between',
          borderBottom: `1px solid ${theme.palette.divider}`,
        }}
      >
        {!collapsed ? (
          <Box>
            <Typography variant="h6" fontWeight="700" color="primary.main">
              RewardHub
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {userRole === 'corporate' ? 'Corporate Portal' : 'Employee Portal'}
            </Typography>
          </Box>
        ) : (
          <Typography variant="h6" fontWeight="700" color="primary.main">
            RH
          </Typography>
        )}
        <IconButton
          size="small"
          onClick={() => setCollapsed(!collapsed)}
          sx={{
            display: variant === 'permanent' ? 'flex' : 'none',
            color: theme.palette.text.secondary,
          }}
        >
          {collapsed ? <ChevronRight /> : <ChevronLeft />}
        </IconButton>
      </Box>

      {/* User Profile */}
      <Box
        sx={{
          p: 2,
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          borderBottom: `1px solid ${theme.palette.divider}`,
          justifyContent: collapsed ? 'center' : 'flex-start',
        }}
      >
        <Avatar
          src={user?.avatar}
          sx={{
            width: collapsed ? 40 : 48,
            height: collapsed ? 40 : 48,
            bgcolor: theme.palette.primary.main,
          }}
        >
          {user?.name?.charAt(0) || 'U'}
        </Avatar>
        {!collapsed && (
          <Box sx={{ flex: 1 }}>
            <Typography variant="body2" fontWeight="600" noWrap color="text.primary">
              {user?.companyName || user?.contactPerson?.name || 'User Name'}
            </Typography>
            <Typography variant="caption" color="text.secondary" noWrap>
              {user?.email || 'user@example.com'}
            </Typography>
            <Typography variant="caption" display="block" color="primary.main">
              {user?.userType}
            </Typography>
          </Box>
        )}
      </Box>

      {/* Navigation */}
      <Box sx={{ flex: 1, overflowY: 'auto', py: 2 }}>
        {navigation.map((section) => renderNavSection(section))}
      </Box>

      {/* Bottom Actions */}
      <Box sx={{ borderTop: `1px solid ${theme.palette.divider}`, p: 2 }}>
        <List>
          <ListItem disablePadding sx={{ display: 'block' }}>
            <Tooltip title={collapsed ? 'Settings' : ''} placement="right" arrow>
              <ListItemButton
                onClick={() => router.push('/settings')}
                sx={{
                  minHeight: 48,
                  justifyContent: collapsed ? 'center' : 'initial',
                  px: 2.5,
                  borderRadius: 2,
                  mb: 0.5,
                  '&:hover': {
                    backgroundColor: alpha(theme.palette.primary.main, 0.08),
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 0,
                    mr: collapsed ? 0 : 2,
                    justifyContent: 'center',
                    color: theme.palette.text.secondary,
                  }}
                >
                  <Settings />
                </ListItemIcon>
                {!collapsed && <ListItemText primary="Settings" />}
              </ListItemButton>
            </Tooltip>
          </ListItem>
          <ListItem disablePadding sx={{ display: 'block' }}>
            <Tooltip title={collapsed ? 'Help' : ''} placement="right" arrow>
              <ListItemButton
                onClick={() => router.push('/help')}
                sx={{
                  minHeight: 48,
                  justifyContent: collapsed ? 'center' : 'initial',
                  px: 2.5,
                  borderRadius: 2,
                  mb: 0.5,
                  '&:hover': {
                    backgroundColor: alpha(theme.palette.primary.main, 0.08),
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 0,
                    mr: collapsed ? 0 : 2,
                    justifyContent: 'center',
                    color: theme.palette.text.secondary,
                  }}
                >
                  <Help />
                </ListItemIcon>
                {!collapsed && <ListItemText primary="Help & Support" />}
              </ListItemButton>
            </Tooltip>
          </ListItem>
          <ListItem disablePadding sx={{ display: 'block' }}>
            <Tooltip title={collapsed ? 'Logout' : ''} placement="right" arrow>
              <ListItemButton
                onClick={handleLogout}
                sx={{
                  minHeight: 48,
                  justifyContent: collapsed ? 'center' : 'initial',
                  px: 2.5,
                  borderRadius: 2,
                  mb: 0.5,
                  color: theme.palette.error.main,
                  '&:hover': {
                    backgroundColor: alpha(theme.palette.error.main, 0.08),
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 0,
                    mr: collapsed ? 0 : 2,
                    justifyContent: 'center',
                    color: 'inherit',
                  }}
                >
                  <Logout />
                </ListItemIcon>
                {!collapsed && <ListItemText primary="Logout" />}
              </ListItemButton>
            </Tooltip>
          </ListItem>
        </List>
      </Box>
    </Box>
  );

  if (variant === 'temporary') {
    return (
      <Drawer
        anchor="left"
        open={open}
        onClose={onClose}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            width: 280,
            boxSizing: 'border-box',
            bgcolor: theme.palette.background.paper,
          },
        }}
      >
        {drawerContent}
      </Drawer>
    );
  }

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        display: { xs: 'none', md: 'block' },
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          bgcolor: theme.palette.background.paper,
          borderRight: `1px solid ${theme.palette.divider}`,
          transition: theme.transitions.create('width', {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
          }),
          overflowX: 'hidden',
        },
      }}
    >
      {drawerContent}
    </Drawer>
  );
}