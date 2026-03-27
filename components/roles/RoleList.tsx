import React from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Avatar,
  Chip,
  Button,
  CircularProgress,
  Alert,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  Security as SecurityIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as VisibilityIcon,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { Role } from '@/app/types/role.types';

interface RoleListProps {
  roles: Role[];
  loading: boolean;
  error: string | null;
  canEdit: boolean;
  canDelete: boolean;
  onEdit: (role: Role) => void;
  onDelete: (id: string, name: string) => void;
  onRefresh: () => void;
}

const RoleList: React.FC<RoleListProps> = ({
  roles,
  loading,
  error,
  canEdit,
  canDelete,
  onEdit,
  onDelete,
  onRefresh,
}) => {
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert
        severity="error"
        action={
          <Button color="inherit" size="small" onClick={onRefresh}>
            Retry
          </Button>
        }
      >
        {error}
      </Alert>
    );
  }

  if (roles.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <SecurityIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
        <Typography variant="h6" color="text.secondary" gutterBottom>
          No Roles Created Yet
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Click "Create Role" to start defining roles and permissions
        </Typography>
      </Box>
    );
  }

  return (
    <Grid container spacing={3}>
      {roles.map((role, index) => (
        <Grid size={{xs:12, sm:6, md:4}} key={role._id}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 4,
                },
              }}
            >
              {role.isDefault && (
                <Chip
                  label="Default"
                  size="small"
                  color="primary"
                  sx={{
                    position: 'absolute',
                    top: -12,
                    right: 16,
                    zIndex: 1,
                  }}
                />
              )}

              <CardContent>
                {/* Header */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                  <Avatar
                    sx={{
                      bgcolor: 'primary.main',
                      width: 48,
                      height: 48,
                    }}
                  >
                    <SecurityIcon />
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="h6" fontWeight={600} gutterBottom>
                      {role.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {role.permissions?.length || 0} modules
                    </Typography>
                  </Box>
                </Box>

                {/* Description */}
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    mb: 2,
                    minHeight: 60,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {role.description || 'No description provided'}
                </Typography>

                {/* Permissions Preview */}
                <Box sx={{ mb: 2 }}>
                  <Typography variant="caption" color="text.secondary" gutterBottom display="block">
                    Key Modules:
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                    {role.permissions?.slice(0, 4).map((perm) => (
                      <Chip
                        key={perm.module}
                        label={perm.module}
                        size="small"
                        variant="outlined"
                        sx={{ fontSize: '0.7rem' }}
                      />
                    ))}
                    {role.permissions?.length > 4 && (
                      <Chip
                        label={`+${role.permissions.length - 4}`}
                        size="small"
                        variant="outlined"
                      />
                    )}
                  </Box>
                </Box>

                {/* Actions */}
                <Box sx={{ display: 'flex', gap: 1, mt: 'auto' }}>
                  <Tooltip title="View Details">
                    <IconButton
                      size="small"
                      onClick={() => onEdit(role)}
                      sx={{ mr: 'auto' }}
                    >
                      <VisibilityIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  
                  {canEdit && (
                    <Tooltip title="Edit Role">
                      <IconButton
                        size="small"
                        color="primary"
                        onClick={() => onEdit(role)}
                        disabled={role.isDefault}
                      >
                        <EditIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  )}
                  
                  {canDelete && (
                    <Tooltip title="Delete Role">
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => onDelete(role._id!, role.name)}
                        disabled={role.isDefault}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  )}
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      ))}
    </Grid>
  );
};

export default RoleList;