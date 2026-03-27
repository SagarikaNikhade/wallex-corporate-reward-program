'use client';

import React from 'react';
import {
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Tooltip,
} from '@mui/material';
import { usePathname, useRouter } from 'next/navigation';
import { useUser } from '@/contexts/UserContext';

interface ProtectedMenuItemProps {
  module: string;
  action: string;
  icon: React.ReactNode;
  text: string;
  path: string;
  collapsed?: boolean;
  onClick?: () => void;
}

const ProtectedMenuItem: React.FC<ProtectedMenuItemProps> = ({
  module,
  action,
  icon,
  text,
  path,
  collapsed = false,
  onClick,
}) => {
  const { hasPermission } = useUser();
  const pathname = usePathname();
  const router = useRouter();

  // Check if user has permission to see this menu item
  if (!hasPermission(module, action)) {
    return null;
  }

  const isActive = pathname === path || pathname?.startsWith(`${path}/`);

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      router.push(path);
    }
  };

  if (collapsed) {
    return (
      <Tooltip title={text} placement="right">
        <ListItem disablePadding sx={{ display: 'block' }}>
          <ListItemButton
            onClick={handleClick}
            selected={isActive}
            sx={{
              minHeight: 48,
              justifyContent: 'center',
              px: 2.5,
              '&.Mui-selected': {
                bgcolor: 'primary.main',
                color: 'white',
                '&:hover': {
                  bgcolor: 'primary.dark',
                },
                '& .MuiListItemIcon-root': {
                  color: 'white',
                },
              },
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 0,
                justifyContent: 'center',
                color: isActive ? 'white' : 'inherit',
              }}
            >
              {icon}
            </ListItemIcon>
          </ListItemButton>
        </ListItem>
      </Tooltip>
    );
  }

  return (
    <ListItem disablePadding>
      <ListItemButton
        onClick={handleClick}
        selected={isActive}
        sx={{
          borderRadius: 1,
          mx: 1,
          mb: 0.5,
          '&.Mui-selected': {
            bgcolor: 'primary.main',
            color: 'white',
            '&:hover': {
              bgcolor: 'primary.dark',
            },
            '& .MuiListItemIcon-root': {
              color: 'white',
            },
          },
        }}
      >
        <ListItemIcon sx={{ color: isActive ? 'white' : 'inherit', minWidth: 40 }}>
          {icon}
        </ListItemIcon>
        <ListItemText primary={text} />
      </ListItemButton>
    </ListItem>
  );
};

export default ProtectedMenuItem;