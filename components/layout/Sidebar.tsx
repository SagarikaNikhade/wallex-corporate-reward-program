// 'use client';

// import React, { useState } from 'react';
// import {
//   Box,
//   Drawer,
//   List,
//   ListItem,
//   ListItemButton,
//   ListItemIcon,
//   ListItemText,
//   Typography,
//   Collapse,
//   Avatar,
//   IconButton,
//   Badge,
//   Tooltip,
//   useTheme,
//   alpha,
// } from '@mui/material';
// import {
//   ExpandLess,
//   ExpandMore,
//   ChevronLeft,
//   ChevronRight,
//   Logout,
//   Settings,
//   Help,
//   Dashboard as DashboardIcon,
//   People as PeopleIcon,
//   Assignment as AssignmentIcon,
// } from '@mui/icons-material';
// import { useRouter, usePathname } from 'next/navigation';
// import { useUser } from '@/contexts/UserContext';
// import ProtectedMenuItem from '@/components/common/ProtectedMenuItem';

// interface SidebarProps {
//   open: boolean;
//   onToggle: () => void;
//   collapsed?: boolean;
//   onMobileClose?: () => void;
// }

// interface MenuItem {
//   text: string;
//   icon: React.ReactNode;
//   path: string;
//   module: string;
//   action: string;
//   children?: MenuItem[];
// }

// interface NavItem {
//   title: string;
//   path: string;
//   icon: React.ElementType;
//   badge?: number;
//   children?: NavItem[];
// }

// interface NavSection {
//   title: string;
//   items: NavItem[];
// }

// // Navigation config based on role
// const getNavigation = (role: string | null): NavSection[] => {
//   console.log("role", role)
//   if (role === 'corporate') {
//     return [
//       {
//         title: 'MAIN',
//         items: [
//           { title: 'Dashboard', path: '/dashboard/corporate', icon: DashboardIcon },
//           { title: 'Employees', path: '/dashboard/corporate/employee', icon: PeopleIcon },
//           { title: 'Organization', path: '/dashboard/corporate/departments', icon: AssignmentIcon },
//           { title: 'Benefit Policy', path: '/dashboard/corporate/benefitPolicy', icon: AssignmentIcon },
//           { title: 'Transactions', path: '/dashboard/corporate/wallet/add', icon: AssignmentIcon },
//            { title: 'Rule Management', path: '/dashboard/corporate/role', icon: AssignmentIcon },
//           { title: 'Rewards', path: '/dashboard/corporate/rewards', icon: AssignmentIcon },
//         ],
//       },
//     ];
//   }
//   return [
//     {
//       title: 'MAIN',
//       items: [
//         { title: 'Dashboard', path: '/dashboard/employee', icon: DashboardIcon },
//         { title: 'My Rewards', path: '/dashboard/employee/rewards', icon: AssignmentIcon },
//       ],
//     },
//   ];
// };

// interface SidebarProps {
//   open: boolean;
//   onClose: () => void;
//   variant?: 'permanent' | 'temporary';
// }

// export default function Sidebar({ open, onClose, variant = 'permanent' }: SidebarProps) {
//   const theme = useTheme(); // Get theme from MUI
//   const router = useRouter();
//   const pathname = usePathname();
//   const { user, userRole, logout } = useUser();
//   const [openMenus, setOpenMenus] = useState<string[]>([]);
//   const [collapsed, setCollapsed] = useState(false);

//   console.log("userRole", userRole)

//   const navigation = getNavigation(userRole);

//   const handleMenuToggle = (title: string) => {
//     setOpenMenus((prev) =>
//       prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]
//     );
//   };

//   const isMenuOpen = (title: string) => openMenus.includes(title);

//   const isActive = (path: string) => {
//     if (path === '/dashboard/corporate' && pathname === '/dashboard/corporate') return true;
//     if (path === '/dashboard/employee' && pathname === '/dashboard/employee') return true;
//     return pathname?.startsWith(path);
//   };

//   const handleNavigation = (path: string) => {
//     router.push(path);
//     if (variant === 'temporary') onClose();
//   };

//   const handleLogout = () => {
//     logout();
//     router.push('/login');
//   };

//   const drawerWidth = collapsed ? 80 : 280;

//   const renderNavItem = (item: NavItem, level = 0) => {
//     const active = isActive(item.path);
//     const hasChildren = item.children && item.children.length > 0;
//     const isOpen = isMenuOpen(item.title);

//     return (
//       <Box key={item.title}>
//         <ListItem disablePadding sx={{ display: 'block' }}>
//           <Tooltip title={collapsed ? item.title : ''} placement="right" arrow>
//             <ListItemButton
//               onClick={() => {
//                 if (hasChildren && !collapsed) {
//                   handleMenuToggle(item.title);
//                 } else if (!hasChildren) {
//                   handleNavigation(item.path);
//                 }
//               }}
//               sx={{
//                 minHeight: 48,
//                 justifyContent: collapsed ? 'center' : 'initial',
//                 px: 2.5,
//                 mx: 1,
//                 borderRadius: 2,
//                 mb: 0.5,
//                 // Use theme colors for active state
//                 backgroundColor: active
//                   ? alpha(theme.palette.primary.main, 0.12)
//                   : 'transparent',
//                 '&:hover': {
//                   backgroundColor: alpha(theme.palette.primary.main, 0.08),
//                 },
//               }}
//             >
//               <ListItemIcon
//                 sx={{
//                   minWidth: 0,
//                   mr: collapsed ? 0 : 2,
//                   justifyContent: 'center',
//                   // Use theme colors for icon
//                   color: active
//                     ? theme.palette.primary.main
//                     : theme.palette.text.secondary,
//                 }}
//               >
//                 {item.badge ? (
//                   <Badge badgeContent={item.badge} color="error">
//                     <item.icon />
//                   </Badge>
//                 ) : (
//                   <item.icon />
//                 )}
//               </ListItemIcon>
//               {!collapsed && (
//                 <>
//                   <ListItemText
//                     primary={item.title}
//                     primaryTypographyProps={{
//                       fontSize: 14,
//                       fontWeight: active ? 600 : 400,
//                       // Use theme colors for text
//                       color: active
//                         ? theme.palette.primary.main
//                         : theme.palette.text.primary,
//                     }}
//                   />
//                   {hasChildren && (isOpen ? <ExpandLess /> : <ExpandMore />)}
//                 </>
//               )}
//             </ListItemButton>
//           </Tooltip>
//         </ListItem>
//         {hasChildren && !collapsed && (
//           <Collapse in={isOpen} timeout="auto" unmountOnExit>
//             <List component="div" disablePadding>
//               {item.children?.map((child) => (
//                 <Box key={child.title} sx={{ pl: 4 }}>
//                   {renderNavItem(child, level + 1)}
//                 </Box>
//               ))}
//             </List>
//           </Collapse>
//         )}
//       </Box>
//     );
//   };

//   const renderNavSection = (section: NavSection) => (
//     <Box key={section.title}>
//       {!collapsed && (
//         <Typography
//           variant="caption"
//           sx={{
//             px: 3,
//             py: 1,
//             display: 'block',
//             color: theme.palette.text.secondary,
//             fontWeight: 600,
//             letterSpacing: '0.5px',
//           }}
//         >
//           {section.title}
//         </Typography>
//       )}
//       <List>
//         {section.items.map((item) => renderNavItem(item))}
//       </List>
//     </Box>
//   );

//   const drawerContent = (
//     <Box
//       sx={{
//         height: '100%',
//         display: 'flex',
//         flexDirection: 'column',
//         bgcolor: theme.palette.background.paper,
//         borderRight: `1px solid ${theme.palette.divider}`,
//       }}
//     >
//       {/* Logo Section */}
//       <Box
//         sx={{
//           p: 2,
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: collapsed ? 'center' : 'space-between',
//           borderBottom: `1px solid ${theme.palette.divider}`,
//         }}
//       >
//         {!collapsed ? (
//           <Box>
//             <Typography variant="h6" fontWeight="700" color="primary.main">
//               RewardHub
//             </Typography>
//             <Typography variant="caption" color="text.secondary">
//               {userRole === 'corporate' ? 'Corporate Portal' : 'Employee Portal'}
//             </Typography>
//           </Box>
//         ) : (
//           <Typography variant="h6" fontWeight="700" color="primary.main">
//             RH
//           </Typography>
//         )}
//         <IconButton
//           size="small"
//           onClick={() => setCollapsed(!collapsed)}
//           sx={{
//             display: variant === 'permanent' ? 'flex' : 'none',
//             color: theme.palette.text.secondary,
//           }}
//         >
//           {collapsed ? <ChevronRight /> : <ChevronLeft />}
//         </IconButton>
//       </Box>

//       {/* User Profile */}
//       <Box
//         sx={{
//           p: 2,
//           display: 'flex',
//           alignItems: 'center',
//           gap: 2,
//           borderBottom: `1px solid ${theme.palette.divider}`,
//           justifyContent: collapsed ? 'center' : 'flex-start',
//         }}
//       >
//         <Avatar
//           src={user?.avatar}
//           sx={{
//             width: collapsed ? 40 : 48,
//             height: collapsed ? 40 : 48,
//             bgcolor: theme.palette.primary.main,
//           }}
//         >
//           {user?.name?.charAt(0) || 'U'}
//         </Avatar>
//         {!collapsed && (
//           <Box sx={{ flex: 1 }}>
//             <Typography variant="body2" fontWeight="600" noWrap color="text.primary">
//               {user?.name || user?.companyName || 'User Name'} {/* ✅ use name set during login */}
//             </Typography>
//             <Typography variant="caption" color="text.secondary" noWrap>
//               {user?.email || 'user@example.com'}
//             </Typography>
//             <Typography variant="caption" display="block" color="primary.main">
//               {userRole}  {/* ✅ use userRole, not user?.userType */}
//             </Typography>
//           </Box>
//         )}
//       </Box>

//       {/* Navigation */}
//       <Box sx={{ flex: 1, overflowY: 'auto', py: 2 }}>
//         {navigation.map((section) => renderNavSection(section))}
//       </Box>

//       {/* Bottom Actions */}
//       <Box sx={{ borderTop: `1px solid ${theme.palette.divider}`, p: 2 }}>
//         <List>
//           <ListItem disablePadding sx={{ display: 'block' }}>
//             <Tooltip title={collapsed ? 'Settings' : ''} placement="right" arrow>
//               <ListItemButton
//                 onClick={() => router.push('/settings')}
//                 sx={{
//                   minHeight: 48,
//                   justifyContent: collapsed ? 'center' : 'initial',
//                   px: 2.5,
//                   borderRadius: 2,
//                   mb: 0.5,
//                   '&:hover': {
//                     backgroundColor: alpha(theme.palette.primary.main, 0.08),
//                   },
//                 }}
//               >
//                 <ListItemIcon
//                   sx={{
//                     minWidth: 0,
//                     mr: collapsed ? 0 : 2,
//                     justifyContent: 'center',
//                     color: theme.palette.text.secondary,
//                   }}
//                 >
//                   <Settings />
//                 </ListItemIcon>
//                 {!collapsed && <ListItemText primary="Settings" />}
//               </ListItemButton>
//             </Tooltip>
//           </ListItem>
//           <ListItem disablePadding sx={{ display: 'block' }}>
//             <Tooltip title={collapsed ? 'Help' : ''} placement="right" arrow>
//               <ListItemButton
//                 onClick={() => router.push('/help')}
//                 sx={{
//                   minHeight: 48,
//                   justifyContent: collapsed ? 'center' : 'initial',
//                   px: 2.5,
//                   borderRadius: 2,
//                   mb: 0.5,
//                   '&:hover': {
//                     backgroundColor: alpha(theme.palette.primary.main, 0.08),
//                   },
//                 }}
//               >
//                 <ListItemIcon
//                   sx={{
//                     minWidth: 0,
//                     mr: collapsed ? 0 : 2,
//                     justifyContent: 'center',
//                     color: theme.palette.text.secondary,
//                   }}
//                 >
//                   <Help />
//                 </ListItemIcon>
//                 {!collapsed && <ListItemText primary="Help & Support" />}
//               </ListItemButton>
//             </Tooltip>
//           </ListItem>
//           <ListItem disablePadding sx={{ display: 'block' }}>
//             <Tooltip title={collapsed ? 'Logout' : ''} placement="right" arrow>
//               <ListItemButton
//                 onClick={handleLogout}
//                 sx={{
//                   minHeight: 48,
//                   justifyContent: collapsed ? 'center' : 'initial',
//                   px: 2.5,
//                   borderRadius: 2,
//                   mb: 0.5,
//                   color: theme.palette.error.main,
//                   '&:hover': {
//                     backgroundColor: alpha(theme.palette.error.main, 0.08),
//                   },
//                 }}
//               >
//                 <ListItemIcon
//                   sx={{
//                     minWidth: 0,
//                     mr: collapsed ? 0 : 2,
//                     justifyContent: 'center',
//                     color: 'inherit',
//                   }}
//                 >
//                   <Logout />
//                 </ListItemIcon>
//                 {!collapsed && <ListItemText primary="Logout" />}
//               </ListItemButton>
//             </Tooltip>
//           </ListItem>
//         </List>
//       </Box>
//     </Box>
//   );

//   if (variant === 'temporary') {
//     return (
//       <Drawer
//         anchor="left"
//         open={open}
//         onClose={onClose}
//         sx={{
//           display: { xs: 'block', md: 'none' },
//           '& .MuiDrawer-paper': {
//             width: 280,
//             boxSizing: 'border-box',
//             bgcolor: theme.palette.background.paper,
//           },
//         }}
//       >
//         {drawerContent}
//       </Drawer>
//     );
//   }

//   return (
//     <Drawer
//       variant="permanent"
//       sx={{
//         width: drawerWidth,
//         flexShrink: 0,
//         display: { xs: 'none', md: 'block' },
//         '& .MuiDrawer-paper': {
//           width: drawerWidth,
//           boxSizing: 'border-box',
//           bgcolor: theme.palette.background.paper,
//           borderRight: `1px solid ${theme.palette.divider}`,
//           transition: theme.transitions.create('width', {
//             easing: theme.transitions.easing.sharp,
//             duration: theme.transitions.duration.enteringScreen,
//           }),
//           overflowX: 'hidden',
//         },
//       }}
//     >
//       {drawerContent}
//     </Drawer>
//   );
// }


// frontend/src/components/layout/Sidebar.tsx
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
  Person as PersonIcon,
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
      path: '/dashboard',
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
          text: 'Organization',
          icon: <BusinessIcon />,
          path: '/dashboard/corporate/departments',
          module: 'departments',
          action: 'view',
        },
        { text: 'Benefit Policy', 
          icon: <AssignmentIcon/> ,
          path: '/dashboard/corporate/benefitPolicy', 
          module: 'benefitpolicy',
          action: 'view',
        },
      ],
    },
    {
      text: 'Wallet',
      icon: <WalletIcon />,
      path: '/dashboard/corporate/wallet/add',
      module: 'wallet',
      action: 'view',
      children: [
        // {
        //   text: 'Wallet Overview',
        //   icon: <WalletIcon />,
        //   path: '/wallet',
        //   module: 'wallet',
        //   action: 'view',
        // },
        {
          text: 'Transactions',
          icon: <AssessmentIcon />,
          path: '/dashboard/corporate/wallet/add',
          module: 'wallet',
          action: 'view_transactions',
        },
        // {
        //   text: 'Add Points',
        //   icon: <StarIcon />,
        //   path: '/wallet/add-points',
        //   module: 'wallet',
        //   action: 'add_points',
        // },
      ],
    },
    // {
    //   text: 'Rewards',
    //   icon: <StarIcon />,
    //   path: '/rewards',
    //   module: 'rewards',
    //   action: 'view',
    //   children: [
    //     {
    //       text: 'All Rewards',
    //       icon: <StarIcon />,
    //       path: '/rewards',
    //       module: 'rewards',
    //       action: 'view',
    //     },
    //     {
    //       text: 'Create Reward',
    //       icon: <StarIcon />,
    //       path: '/rewards/create',
    //       module: 'rewards',
    //       action: 'create',
    //     },
    //     {
    //       text: 'Pending Approvals',
    //       icon: <StarIcon />,
    //       path: '/rewards/approvals',
    //       module: 'rewards',
    //       action: 'approve',
    //     },
    //   ],
    // },
    // {
    //   text: 'Reports',
    //   icon: <AssessmentIcon />,
    //   path: '/reports',
    //   module: 'reports',
    //   action: 'view',
    //   children: [
    //     {
    //       text: 'Analytics',
    //       icon: <AssessmentIcon />,
    //       path: '/reports/analytics',
    //       module: 'reports',
    //       action: 'view',
    //     },
    //     {
    //       text: 'Export Reports',
    //       icon: <AssessmentIcon />,
    //       path: '/reports/export',
    //       module: 'reports',
    //       action: 'export',
    //     },
    //   ],
    // },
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
      path: '/notifications',
      module: 'notifications',
      action: 'view',
    },
    {
      text: 'Settings',
      icon: <SettingsIcon />,
      path: '/settings',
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
            {user.name?.charAt(0)}
          </Avatar>
          <Box sx={{ flex: 1, overflow: 'hidden' }}>
            <Typography variant="body2" fontWeight={600} noWrap>
              {user.name}
            </Typography>
            <Typography variant="caption" color="text.secondary" noWrap>
              {user.accessRole || user.role}
            </Typography>
          </Box>
        </Box>
      )}

      {collapsed && user && (
        <Tooltip title={user.name} placement="right">
          <Box sx={{ p: 2, display: 'flex', justifyContent: 'center' }}>
            <Avatar sx={{ bgcolor: 'primary.main' }}>
              {user.name?.charAt(0)}
            </Avatar>
          </Box>
        </Tooltip>
      )}

      {/* Navigation Menu */}
      <List sx={{ flex: 1, py: 1 }}>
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