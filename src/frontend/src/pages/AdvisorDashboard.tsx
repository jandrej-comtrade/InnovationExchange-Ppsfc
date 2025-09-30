import React, { useState } from 'react';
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
  Tabs,
  Tab,
  Avatar,
  IconButton,
  Menu,
  MenuItem,
  Badge,
  LinearProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  InputAdornment,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  ListItemSecondaryAction,
} from '@mui/material';
import {
  Add,
  Visibility,
  Edit,
  MoreVert,
  Search,
  FilterList,
  Download,
  Refresh,
  TrendingUp,
  People,
  Assignment,
  CheckCircle,
  Schedule,
  Warning,
  PersonAdd,
  Assessment,
  Notifications,
  Settings,
} from '@mui/icons-material';

const AdvisorDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedClient, setSelectedClient] = useState<string | null>(null);
  const [createClientOpen, setCreateClientOpen] = useState(false);

  // Mock data - in real app, this would come from API
  const clients = [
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

  const recentActivities = [
    {
      id: 1,
      client: 'John Doe',
      action: 'Completed KYC verification',
      time: '2 hours ago',
      type: 'success',
    },
    {
      id: 2,
      client: 'Jane & John Smith',
      action: 'Documents signed',
      time: '4 hours ago',
      type: 'success',
    },
    {
      id: 3,
      client: 'Mike Johnson',
      action: 'Application submitted',
      time: '1 day ago',
      type: 'info',
    },
    {
      id: 4,
      client: 'Sarah Wilson',
      action: 'Needs analysis completed',
      time: '2 days ago',
      type: 'info',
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
    const matchesSearch = client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         client.email.toLowerCase().includes(searchTerm.toLowerCase());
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

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  const stats = {
    total: clients.length,
    inProgress: clients.filter(c => c.status === 'InProgress').length,
    awaitingSignature: clients.filter(c => c.status === 'AwaitingSignature').length,
    completed: clients.filter(c => c.status === 'Completed').length,
    draft: clients.filter(c => c.status === 'Draft').length,
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" gutterBottom>
            Advisor Dashboard
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage your client onboarding pipeline and track progress.
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <IconButton>
            <Badge badgeContent={3} color="error">
              <Notifications />
            </Badge>
          </IconButton>
          <IconButton>
            <Settings />
          </IconButton>
        </Box>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={2.4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <People color="primary" />
                <Typography variant="h6" sx={{ ml: 1 }}>
                  Total Clients
                </Typography>
              </Box>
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
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Schedule color="primary" />
                <Typography variant="h6" sx={{ ml: 1 }}>
                  In Progress
                </Typography>
              </Box>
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
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Assignment color="warning" />
                <Typography variant="h6" sx={{ ml: 1 }}>
                  Awaiting Signature
                </Typography>
              </Box>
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
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <CheckCircle color="success" />
                <Typography variant="h6" sx={{ ml: 1 }}>
                  Completed
                </Typography>
              </Box>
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
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <TrendingUp color="info" />
                <Typography variant="h6" sx={{ ml: 1 }}>
                  Success Rate
                </Typography>
              </Box>
              <Typography variant="h4" color="info.main">
                87%
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Completion rate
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
              startIcon={<Download />}
              size="large"
            >
              Export Data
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
              startIcon={<Refresh />}
              size="large"
            >
              Refresh Data
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Main Content Tabs */}
      <Card>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={activeTab} onChange={handleTabChange}>
            <Tab label="Client Pipeline" />
            <Tab label="Recent Activity" />
            <Tab label="Analytics" />
          </Tabs>
        </Box>

        {/* Client Pipeline Tab */}
        {activeTab === 0 && (
          <CardContent>
            {/* Filters */}
            <Box sx={{ mb: 3, display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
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

            {/* Clients Table */}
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
                          <Avatar
                            src={client.avatar}
                            sx={{ width: 40, height: 40, mr: 2 }}
                          />
                          <Box>
                            <Typography variant="subtitle2">
                              {client.name}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {client.email}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={client.type}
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
                            value={client.progress}
                            sx={{ flexGrow: 1, mr: 1 }}
                          />
                          <Typography variant="caption" sx={{ minWidth: 35 }}>
                            {client.progress}%
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={client.priority}
                          size="small"
                          color={getPriorityColor(client.priority) as any}
                          variant="outlined"
                        />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {client.lastActivity}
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
        )}

        {/* Recent Activity Tab */}
        {activeTab === 1 && (
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Recent Activity
            </Typography>
            <List>
              {recentActivities.map((activity, index) => (
                <React.Fragment key={activity.id}>
                  <ListItem>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: activity.type === 'success' ? 'success.main' : 'primary.main' }}>
                        {activity.type === 'success' ? <CheckCircle /> : <Assignment />}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={`${activity.client} - ${activity.action}`}
                      secondary={activity.time}
                    />
                  </ListItem>
                  {index < recentActivities.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
          </CardContent>
        )}

        {/* Analytics Tab */}
        {activeTab === 2 && (
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Analytics & Insights
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Completion Trends
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Chart showing completion rates over time would go here
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Client Distribution
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Pie chart showing client types and status distribution would go here
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </CardContent>
        )}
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
          <TextField
            autoFocus
            margin="dense"
            label="Client Name"
            fullWidth
            variant="outlined"
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            label="Email"
            type="email"
            fullWidth
            variant="outlined"
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            label="Phone"
            fullWidth
            variant="outlined"
            sx={{ mb: 2 }}
          />
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Client Type</InputLabel>
            <Select label="Client Type">
              <MenuItem value="Individual">Individual</MenuItem>
              <MenuItem value="Joint">Joint</MenuItem>
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCreateClientOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => setCreateClientOpen(false)}>
            Create Client
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export { AdvisorDashboard };

