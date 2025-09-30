import React from 'react';
import { Box, AppBar, Toolbar, Typography, Container } from '@mui/material';
import { Security, ExitToApp } from '@mui/icons-material';
import { Button } from '@mui/material';

interface OnboardingLayoutProps {
  children: React.ReactNode;
}

export const OnboardingLayout: React.FC<OnboardingLayoutProps> = ({ children }) => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar position="static" elevation={1}>
        <Toolbar>
          <Security sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            PPFS Digital Onboarding
          </Typography>
          <Button
            color="inherit"
            startIcon={<ExitToApp />}
            onClick={() => window.close()}
          >
            Exit
          </Button>
        </Toolbar>
      </AppBar>
      
      <Box component="main" sx={{ flexGrow: 1 }}>
        {children}
      </Box>
      
      <Box
        component="footer"
        sx={{
          py: 2,
          px: 2,
          mt: 'auto',
          backgroundColor: 'grey.100',
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="body2" color="text.secondary" align="center">
            © 2024 Protection & Prosperity Financial Services. All rights reserved.
          </Typography>
        </Container>
      </Box>
    </Box>
  );
};






