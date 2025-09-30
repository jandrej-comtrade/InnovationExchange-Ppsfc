import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Avatar,
  IconButton,
  Menu,
  MenuItem,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  LinearProgress,
  Badge,
  Alert,
  Snackbar,
  CircularProgress,
} from '@mui/material';
import {
  Add,
  Search,
  FilterList,
  MoreVert,
  Visibility,
  Edit,
  PersonAdd,
  Download,
  Refresh,
  Assessment,
} from '@mui/icons-material';
import { clientsService, Client, CreateClientRequest } from '../services/clients.service';

const ClientsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedClient, setSelectedClient] = useState<string | null>(null);
  const [createClientOpen, setCreateClientOpen] = useState(false);
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [createLoading, setCreateLoading] = useState(false);
  const [newClient, setNewClient] = useState({
    clientType: 'Individual' as 'Individual' | 'Joint',
    primaryEmail: '',
    secondaryEmail: '',
    crmId: '',
  });

  // Load clients on component mount
  useEffect(() => {
    loadClients();
  }, []);

  const loadClients = async () => {
    try {
      setLoading(true);
      setError(null);
      const clientsData = await clientsService.getClients();
      setClients(clientsData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load clients');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateClient = async () => {
    try {
      setCreateLoading(true);
      setError(null);
      
      const clientData: CreateClientRequest = {
        clientType: newClient.clientType,
        primaryEmail: newClient.primaryEmail,
        secondaryEmail: newClient.secondaryEmail || undefined,
        crmId: newClient.crmId || undefined,
      };

      const createdClient = await clientsService.createClient(clientData);
      setClients(prev => [createdClient, ...prev]);
      setCreateClientOpen(false);
      setNewClient({
        clientType: 'Individual',
        primaryEmail: '',
        secondaryEmail: '',
        crmId: '',
      });
      setSuccessMessage('Client created successfully!');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create client');
    } finally {
      setCreateLoading(false);
    }
  };

  const handleRefresh = () => {
    loadClients();
  };

  // Mock data for demonstration (will be replaced by real data)
  const mockClients = [
    {
      id: 'cl_001',
      name: 'John Doe',
      email: 'john@example.com',
      status: 'InProgress',
      type: 'Individual',
      created: '2024-01-15',
      lastActivity: '2024-01-20',
      progress: 65,
      avatar: 'https://i.pravatar.cc/150?u=john',
      phone: '+1 555-0123',
      priority: 'High',
    },
    {
      id: 'cl_002',
      name: 'Jane & John Smith',
      email: 'jane@example.com',
      status: 'AwaitingSignature',
      type: 'Joint',
      created: '2024-01-10',
      lastActivity: '2024-01-19',
      progress: 90,
      avatar: 'https://i.pravatar.cc/150?u=jane',
      phone: '+1 555-0124',
      priority: 'Medium',
    },
    {
      id: 'cl_003',
      name: 'Mike Johnson',
      email: 'mike@example.com',
      status: 'Completed',
      type: 'Individual',
      created: '2024-01-05',
      lastActivity: '2024-01-18',
      progress: 100,
      avatar: 'https://i.pravatar.cc/150?u=mike',
      phone: '+1 555-0125',
      priority: 'Low',
    },
    {
      id: 'cl_004',
      name: 'Sarah Wilson',
      email: 'sarah@example.com',
      status: 'Draft',
      type: 'Individual',
      created: '2024-01-22',
      lastActivity: '2024-01-22',
      progress: 25,
      avatar: 'https://i.pravatar.cc/150?u=sarah',
      phone: '+1 555-0126',
      priority: 'High',
    },
    {
      id: 'cl_005',
      name: 'Robert & Lisa Brown',
      email: 'robert@example.com',
      status: 'InProgress',
      type: 'Joint',
      created: '2024-01-18',
      lastActivity: '2024-01-21',
      progress: 45,
      avatar: 'https://i.pravatar.cc/150?u=robert',
      phone: '+1 555-0127',
      priority: 'Medium',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Draft':
        return 'default';
      case 'InProgress':
        return 'primary';
      case 'AwaitingSignature':
        return 'warning';
      case 'Completed':
        return 'success';
      default:
        return 'default';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High':
        return 'error';
      case 'Medium':
        return 'warning';
      case 'Low':
        return 'success';
      default:
        return 'default';
    }
  };

  const filteredClients = clients.filter(client => {
    const matchesSearch = client.primaryEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (client.secondaryEmail && client.secondaryEmail.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || client.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>, clientId: string) => {
    setAnchorEl(event.currentTarget);
    setSelectedClient(clientId);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedClient(null);
  };

  const stats = {
    total: clients.length,
    inProgress: clients.filter(c => c.status === 'InProgress').length,
    awaitingSignature: clients.filter(c => c.status === 'AwaitingSignature').length,
    completed: clients.filter(c => c.status === 'Completed').length,
    draft: clients.filter(c => c.status === 'Draft').length,
  };

  if (loading) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
          <CircularProgress size={60} />
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Error Alert */}
      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {/* Success Alert */}
      {successMessage && (
        <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccessMessage(null)}>
          {successMessage}
        </Alert>
      )}

      {/* Header */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" gutterBottom>
            Client Management
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage and track your client onboarding pipeline.
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            startIcon={<Download />}
            size="large"
          >
            Export
          </Button>
          <Button
            variant="outlined"
            startIcon={<Refresh />}
            size="large"
            onClick={handleRefresh}
            disabled={loading}
          >
            Refresh
          </Button>
        </Box>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={2.4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Total Clients
              </Typography>
              <Typography variant="h4" color="primary">
                {stats.total}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                +2 this week
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                In Progress
              </Typography>
              <Typography variant="h4" color="primary.main">
                {stats.inProgress}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Active cases
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Awaiting Signature
              </Typography>
              <Typography variant="h4" color="warning.main">
                {stats.awaitingSignature}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Pending signatures
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Completed
              </Typography>
              <Typography variant="h4" color="success.main">
                {stats.completed}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                This month
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Draft
              </Typography>
              <Typography variant="h4" color="info.main">
                {stats.draft}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Not started
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Quick Actions */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Quick Actions
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              startIcon={<PersonAdd />}
              size="large"
              onClick={() => setCreateClientOpen(true)}
            >
              Create New Client
            </Button>
            <Button
              variant="outlined"
              startIcon={<Assessment />}
              size="large"
            >
              Generate Report
            </Button>
            <Button
              variant="outlined"
              startIcon={<Download />}
              size="large"
            >
              Bulk Export
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
            <TextField
              placeholder="Search clients..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
              sx={{ minWidth: 250 }}
            />
            <FormControl sx={{ minWidth: 150 }}>
              <InputLabel>Status</InputLabel>
              <Select
                value={statusFilter}
                label="Status"
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <MenuItem value="all">All Status</MenuItem>
                <MenuItem value="Draft">Draft</MenuItem>
                <MenuItem value="InProgress">In Progress</MenuItem>
                <MenuItem value="AwaitingSignature">Awaiting Signature</MenuItem>
                <MenuItem value="Completed">Completed</MenuItem>
              </Select>
            </FormControl>
            <Button
              variant="outlined"
              startIcon={<FilterList />}
            >
              More Filters
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Clients Table */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            All Clients ({filteredClients.length})
          </Typography>
          <TableContainer component={Paper} variant="outlined">
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Client</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Progress</TableCell>
                  <TableCell>Priority</TableCell>
                  <TableCell>Last Activity</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
                <TableBody>
                  {filteredClients.map((client) => (
                    <TableRow key={client.id} hover>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Avatar sx={{ width: 40, height: 40, mr: 2, bgcolor: 'primary.main' }}>
                            {client.primaryEmail.charAt(0).toUpperCase()}
                          </Avatar>
                          <Box>
                            <Typography variant="subtitle2">
                              {client.clientType} Client
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {client.primaryEmail}
                            </Typography>
                            {client.secondaryEmail && (
                              <Typography variant="caption" color="text.secondary" display="block">
                                {client.secondaryEmail}
                              </Typography>
                            )}
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={client.clientType}
                          size="small"
                          variant="outlined"
                        />
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={client.status}
                          size="small"
                          color={getStatusColor(client.status) as any}
                        />
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', minWidth: 100 }}>
                          <LinearProgress
                            variant="determinate"
                            value={client.status === 'Completed' ? 100 : client.status === 'InProgress' ? 50 : 25}
                            sx={{ flexGrow: 1, mr: 1 }}
                          />
                          <Typography variant="caption" sx={{ minWidth: 35 }}>
                            {client.status === 'Completed' ? 100 : client.status === 'InProgress' ? 50 : 25}%
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label="Medium"
                          size="small"
                          color="warning"
                          variant="outlined"
                        />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {new Date(client.lastActivity).toLocaleDateString()}
                        </Typography>
                      </TableCell>
                      <TableCell align="right">
                        <Box sx={{ display: 'flex', gap: 1 }}>
                          <Button
                            size="small"
                            startIcon={<Visibility />}
                            variant="outlined"
                          >
                            View
                          </Button>
                          <Button
                            size="small"
                            startIcon={<Edit />}
                            variant="outlined"
                          >
                            Edit
                          </Button>
                          <IconButton
                            size="small"
                            onClick={(e) => handleMenuClick(e, client.id)}
                          >
                            <MoreVert />
                          </IconButton>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Action Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleMenuClose}>View Details</MenuItem>
        <MenuItem onClick={handleMenuClose}>Edit Client</MenuItem>
        <MenuItem onClick={handleMenuClose}>Send Reminder</MenuItem>
        <MenuItem onClick={handleMenuClose}>Download Documents</MenuItem>
        <MenuItem onClick={handleMenuClose} sx={{ color: 'error.main' }}>
          Archive Client
        </MenuItem>
      </Menu>

      {/* Create Client Dialog */}
      <Dialog open={createClientOpen} onClose={() => setCreateClientOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Create New Client</DialogTitle>
        <DialogContent>
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Client Type</InputLabel>
            <Select
              value={newClient.clientType}
              label="Client Type"
              onChange={(e) => setNewClient(prev => ({ ...prev, clientType: e.target.value as 'Individual' | 'Joint' }))}
            >
              <MenuItem value="Individual">Individual</MenuItem>
              <MenuItem value="Joint">Joint</MenuItem>
            </Select>
          </FormControl>
          <TextField
            autoFocus
            margin="dense"
            label="Primary Email"
            type="email"
            fullWidth
            variant="outlined"
            value={newClient.primaryEmail}
            onChange={(e) => setNewClient(prev => ({ ...prev, primaryEmail: e.target.value }))}
            sx={{ mb: 2 }}
            required
          />
          <TextField
            margin="dense"
            label="Secondary Email (for Joint clients)"
            type="email"
            fullWidth
            variant="outlined"
            value={newClient.secondaryEmail}
            onChange={(e) => setNewClient(prev => ({ ...prev, secondaryEmail: e.target.value }))}
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            label="CRM ID (optional)"
            fullWidth
            variant="outlined"
            value={newClient.crmId}
            onChange={(e) => setNewClient(prev => ({ ...prev, crmId: e.target.value }))}
            sx={{ mb: 2 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCreateClientOpen(false)} disabled={createLoading}>
            Cancel
          </Button>
          <Button 
            variant="contained" 
            onClick={handleCreateClient}
            disabled={createLoading || !newClient.primaryEmail}
          >
            {createLoading ? <CircularProgress size={20} /> : 'Create Client'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export { ClientsPage };
