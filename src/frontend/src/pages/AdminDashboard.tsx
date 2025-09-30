import React from 'react';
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
} from '@mui/material';
import { Settings, People, Analytics, Security } from '@mui/icons-material';

const AdminDashboard: React.FC = () => {
  // Mock data - in real app, this would come from API
  const systemStats = {
    totalClients: 156,
    activeSessions: 23,
    completedToday: 8,
    avgCompletionTime: '42 minutes',
  };

  const recentActivity = [
    {
      id: 1,
      action: 'Client completed onboarding',
      client: 'John Doe',
      timestamp: '2024-01-20 14:30',
      status: 'success',
    },
    {
      id: 2,
      action: 'OCR processing failed',
      client: 'Jane Smith',
      timestamp: '2024-01-20 13:45',
      status: 'error',
    },
    {
      id: 3,
      action: 'KYC verification completed',
      client: 'Mike Johnson',
      timestamp: '2024-01-20 12:15',
      status: 'success',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'success';
      case 'error':
        return 'error';
      case 'warning':
        return 'warning';
      default:
        return 'default';
    }
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          Admin Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          System overview and administrative controls.
        </Typography>
      </Box>

      {/* System Stats */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <People sx={{ mr: 1, color: 'primary.main' }} />
                <Typography color="text.secondary">
                  Total Clients
                </Typography>
              </Box>
              <Typography variant="h4">
                {systemStats.totalClients}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Analytics sx={{ mr: 1, color: 'primary.main' }} />
                <Typography color="text.secondary">
                  Active Sessions
                </Typography>
              </Box>
              <Typography variant="h4" color="primary.main">
                {systemStats.activeSessions}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Security sx={{ mr: 1, color: 'success.main' }} />
                <Typography color="text.secondary">
                  Completed Today
                </Typography>
              </Box>
              <Typography variant="h4" color="success.main">
                {systemStats.completedToday}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Settings sx={{ mr: 1, color: 'info.main' }} />
                <Typography color="text.secondary">
                  Avg. Completion Time
                </Typography>
              </Box>
              <Typography variant="h4" color="info.main">
                {systemStats.avgCompletionTime}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Admin Actions */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                System Management
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Button variant="outlined" startIcon={<Settings />}>
                  System Settings
                </Button>
                <Button variant="outlined" startIcon={<People />}>
                  User Management
                </Button>
                <Button variant="outlined" startIcon={<Analytics />}>
                  Analytics & Reports
                </Button>
                <Button variant="outlined" startIcon={<Security />}>
                  Security & Compliance
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Recent Activity
              </Typography>
              <TableContainer component={Paper} variant="outlined">
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Action</TableCell>
                      <TableCell>Client</TableCell>
                      <TableCell>Time</TableCell>
                      <TableCell>Status</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {recentActivity.map((activity) => (
                      <TableRow key={activity.id}>
                        <TableCell>
                          <Typography variant="body2">
                            {activity.action}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            {activity.client}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="caption" color="text.secondary">
                            {activity.timestamp}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={activity.status}
                            size="small"
                            color={getStatusColor(activity.status) as any}
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export { AdminDashboard };






