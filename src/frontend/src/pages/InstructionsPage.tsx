import React from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Paper,
} from '@mui/material';
import {
  CheckCircle,
  Security,
  Speed,
  Analytics,
  Support,
  ArrowBack,
  Login,
  PersonAdd,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const InstructionsPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const features = [
    {
      icon: <Security sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Secure & Compliant',
      description: 'GDPR-compliant data handling with end-to-end encryption and audit logging.',
    },
    {
      icon: <Speed sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Fast & Efficient',
      description: 'Complete client onboarding in under 45 minutes with automated workflows.',
    },
    {
      icon: <Analytics sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Smart Analysis',
      description: 'AI-powered financial needs analysis with real-time gap calculations.',
    },
    {
      icon: <Support sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Expert Support',
      description: 'Dedicated support team and comprehensive documentation.',
    },
  ];

  const steps = [
    {
      title: 'For Financial Advisors',
      description: 'Access your dashboard to manage clients and track their onboarding progress.',
      action: 'Login as Advisor',
      icon: <Login />,
      onClick: () => {
        login('advisor');
        navigate('/advisor');
      },
    },
    {
      title: 'For Clients',
      description: 'Start your digital onboarding journey to complete your financial planning.',
      action: 'Start as Client',
      icon: <PersonAdd />,
      onClick: () => navigate('/onboard'),
    },
  ];

  return (
    <Box>
      {/* Header */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #003366 0%, #2E8B57 100%)',
          color: 'white',
          py: 4,
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Button
              startIcon={<ArrowBack />}
              onClick={() => navigate('/')}
              sx={{ color: 'white', mr: 2 }}
            >
              Back to Home
            </Button>
          </Box>
          <Typography variant="h3" component="h1" gutterBottom>
            PPFS Digital Client Onboarding
          </Typography>
          <Typography variant="h5" sx={{ opacity: 0.9 }}>
            Complete instructions for using our secure, efficient, and intelligent platform.
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        {/* Getting Started */}
        <Box sx={{ mb: 6 }}>
          <Typography variant="h4" gutterBottom>
            Getting Started
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            Choose your role to begin using the PPFS Digital Client Onboarding system:
          </Typography>

          <Grid container spacing={3}>
            {steps.map((step, index) => (
              <Grid item xs={12} md={6} key={index}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'transform 0.2s',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                    },
                  }}
                >
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Box sx={{ mr: 2, color: 'primary.main' }}>
                        {step.icon}
                      </Box>
                      <Typography variant="h6">
                        {step.title}
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                      {step.description}
                    </Typography>
                    <Button
                      variant="contained"
                      fullWidth
                      onClick={step.onClick}
                      startIcon={step.icon}
                    >
                      {step.action}
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Divider sx={{ my: 6 }} />

        {/* Features */}
        <Box sx={{ mb: 6 }}>
          <Typography variant="h4" gutterBottom>
            Platform Features
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            Experience the future of financial services client onboarding with these key features:
          </Typography>

          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    textAlign: 'center',
                    p: 3,
                  }}
                >
                  <Box sx={{ mb: 2 }}>
                    {feature.icon}
                  </Box>
                  <Typography variant="h6" gutterBottom>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {feature.description}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Divider sx={{ my: 6 }} />

        {/* How It Works */}
        <Box sx={{ mb: 6 }}>
          <Typography variant="h4" gutterBottom>
            How It Works
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            Our streamlined process ensures a smooth onboarding experience:
          </Typography>

          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 3, textAlign: 'center' }}>
                <Typography variant="h6" gutterBottom>
                  1. Initial Setup
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Create your account and provide basic information to get started.
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 3, textAlign: 'center' }}>
                <Typography variant="h6" gutterBottom>
                  2. Complete Onboarding
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Fill out the comprehensive financial planning questionnaire.
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 3, textAlign: 'center' }}>
                <Typography variant="h6" gutterBottom>
                  3. Get Your Report
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Receive your personalized financial analysis and recommendations.
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Box>

        <Divider sx={{ my: 6 }} />

        {/* Support */}
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="h4" gutterBottom>
            Need Help?
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            Our support team is here to help you every step of the way.
          </Typography>
          <List sx={{ maxWidth: 400, mx: 'auto' }}>
            <ListItem>
              <ListItemIcon>
                <CheckCircle color="success" />
              </ListItemIcon>
              <ListItemText primary="24/7 Technical Support" />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <CheckCircle color="success" />
              </ListItemIcon>
              <ListItemText primary="Comprehensive Documentation" />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <CheckCircle color="success" />
              </ListItemIcon>
              <ListItemText primary="Video Tutorials" />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <CheckCircle color="success" />
              </ListItemIcon>
              <ListItemText primary="Live Chat Support" />
            </ListItem>
          </List>
        </Box>
      </Container>
    </Box>
  );
};

export { InstructionsPage };

