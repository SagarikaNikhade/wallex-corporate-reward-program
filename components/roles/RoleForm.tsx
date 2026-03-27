import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Typography,
  Chip,
  IconButton,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
} from '@mui/material';
import {
  Add as AddIcon,
  Delete as DeleteIcon,
  ExpandMore as ExpandMoreIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import { Role, Permission } from "../../app/types/role.types";

interface RoleFormProps {
  open: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
  editingRole?: Role | null;
  saving?: boolean;
}

const RoleForm: React.FC<RoleFormProps> = ({
  open,
  onClose,
  onSave,
  editingRole,
  saving = false,
}) => {
  const [roleName, setRoleName] = useState('');
  const [description, setDescription] = useState('');
  const [permissions, setPermissions] = useState<Record<string, string[]>>({});
  const [newModule, setNewModule] = useState('');
  const [newAction, setNewAction] = useState('');
  const [selectedModule, setSelectedModule] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingRole) {
      setRoleName(editingRole.name);
      setDescription(editingRole.description || '');
      
      const permMap: Record<string, string[]> = {};
      editingRole.permissions.forEach((perm: Permission) => {
        permMap[perm.module] = perm.actions;
      });
      setPermissions(permMap);
    } else {
      setRoleName('');
      setDescription('');
      setPermissions({});
    }
    setError('');
  }, [editingRole, open]);

  const handleAddModule = () => {
    if (!newModule.trim()) {
      setError('Module name is required');
      return;
    }
    
    const moduleKey = newModule.trim().toLowerCase().replace(/\s+/g, '_');
    
    if (permissions[moduleKey]) {
      setError(`Module "${moduleKey}" already exists`);
      return;
    }
    
    setPermissions({ ...permissions, [moduleKey]: [] });
    setNewModule('');
    setError('');
  };

  const handleRemoveModule = (module: string) => {
    const newPermissions = { ...permissions };
    delete newPermissions[module];
    setPermissions(newPermissions);
  };

  const handleAddAction = (module: string) => {
    if (!newAction.trim()) {
      setError('Action name is required');
      return;
    }
    
    const actionKey = newAction.trim().toLowerCase().replace(/\s+/g, '_');
    
    if (permissions[module]?.includes(actionKey)) {
      setError(`Action "${actionKey}" already exists in this module`);
      return;
    }
    
    setPermissions({
      ...permissions,
      [module]: [...(permissions[module] || []), actionKey],
    });
    setNewAction('');
    setSelectedModule('');
    setError('');
  };

  const handleRemoveAction = (module: string, action: string) => {
    setPermissions({
      ...permissions,
      [module]: permissions[module].filter(a => a !== action),
    });
  };

  const handleSubmit = () => {
    if (!roleName.trim()) {
      setError('Role name is required');
      return;
    }
    
    if (Object.keys(permissions).length === 0) {
      setError('At least one permission module is required');
      return;
    }
    
    const permissionsArray = Object.entries(permissions).map(([module, actions]) => ({
      module,
      actions: actions.length > 0 ? actions : [],
    }));
    
    onSave({
      name: roleName.trim(),
      description: description.trim(),
      permissions: permissionsArray,
    });
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6">
            {editingRole ? 'Edit Role' : 'Create New Role'}
          </Typography>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {error && (
            <Alert severity="error" onClose={() => setError('')}>
              {error}
            </Alert>
          )}

          {/* Basic Info */}
          <TextField
            label="Role Name *"
            value={roleName}
            onChange={(e) => setRoleName(e.target.value)}
            fullWidth
            placeholder="e.g., HR Manager, Finance Admin"
            disabled={saving}
          />

          <TextField
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            fullWidth
            multiline
            rows={2}
            placeholder="Describe what this role can do"
            disabled={saving}
          />

          {/* Add Module Section */}
          <Box>
            <Typography variant="subtitle2" fontWeight={600} gutterBottom>
              Add New Module
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <TextField
                size="small"
                placeholder="Module name (e.g., custom_reports)"
                value={newModule}
                onChange={(e) => setNewModule(e.target.value)}
                fullWidth
                disabled={saving}
              />
              <Button
                variant="outlined"
                onClick={handleAddModule}
                startIcon={<AddIcon />}
                disabled={saving || !newModule.trim()}
              >
                Add
              </Button>
            </Box>
          </Box>

          {/* Permissions List */}
          <Box>
            <Typography variant="subtitle2" fontWeight={600} gutterBottom>
              Permissions
            </Typography>

            {Object.keys(permissions).length === 0 ? (
              <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 3 }}>
                No modules added. Click "Add Module" to start.
              </Typography>
            ) : (
              Object.entries(permissions).map(([module, actions]) => (
                <Accordion key={module} sx={{ mb: 1 }}>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flex: 1 }}>
                      <Typography variant="body1" fontWeight={500}>
                        {module}
                      </Typography>
                      <Chip
                        label={`${actions.length} actions`}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                      <IconButton
                        size="small"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemoveModule(module);
                        }}
                        sx={{ ml: 'auto' }}
                        disabled={saving}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  </AccordionSummary>

                  <AccordionDetails>
                    {/* Existing Actions */}
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="caption" color="text.secondary">
                        Actions:
                      </Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mt: 1 }}>
                        {actions.map(action => (
                          <Chip
                            key={action}
                            label={action}
                            size="small"
                            onDelete={() => handleRemoveAction(module, action)}
                            disabled={saving}
                          />
                        ))}
                        {actions.length === 0 && (
                          <Typography variant="caption" color="text.secondary">
                            No actions added yet
                          </Typography>
                        )}
                      </Box>
                    </Box>

                    {/* Add New Action */}
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <TextField
                        size="small"
                        placeholder="New action (e.g., approve, export)"
                        value={selectedModule === module ? newAction : ''}
                        onChange={(e) => {
                          setSelectedModule(module);
                          setNewAction(e.target.value);
                        }}
                        fullWidth
                        disabled={saving}
                      />
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => handleAddAction(module)}
                        disabled={saving || !newAction.trim() || selectedModule !== module}
                      >
                        Add
                      </Button>
                    </Box>
                  </AccordionDetails>
                </Accordion>
              ))
            )}
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 2.5 }}>
        <Button onClick={onClose} disabled={saving}>
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={saving || !roleName.trim() || Object.keys(permissions).length === 0}
        >
          {saving ? 'Saving...' : editingRole ? 'Update Role' : 'Create Role'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default RoleForm;