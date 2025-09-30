import React, { useState } from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Stepper, 
  Step, 
  StepLabel, 
  Button, 
  Card, 
  CardContent,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  Alert
} from '@mui/material';
import { useOnboarding } from '../contexts/OnboardingContext';
import { LoadingSpinner } from '../components/common/LoadingSpinner';

const OnboardingPage: React.FC = () => {
  const { clientData, loading, error, currentStep, totalSteps, nextStep, previousStep, updateClientData } = useOnboarding();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    clientType: 'Individual'
  });

  if (loading) {
    return <LoadingSpinner message="Setting up your onboarding session..." />;
  }

  if (error) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          <Typography variant="h6" gutterBottom>
            Error Loading Session
          </Typography>
          <Typography variant="body1">
            {error}
          </Typography>
        </Alert>
        <Button variant="contained" onClick={() => window.location.reload()}>
          Try Again
        </Button>
      </Container>
    );
  }

  if (!clientData) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="warning" sx={{ mb: 2 }}>
          <Typography variant="h6" gutterBottom>
            Session Not Found
          </Typography>
          <Typography variant="body1">
            The onboarding session you're looking for doesn't exist or has expired.
          </Typography>
        </Alert>
        <Button variant="contained" onClick={() => window.location.href = '/onboard'}>
          Start New Session
        </Button>
      </Container>
    );
  }

  const steps = [
    'Personal Details',
    'Dependents',
    'Employment',
    'Income & Expenses',
    'Assets & Liabilities',
    'Protection Policies',
    'Pensions',
    'Goals & Planning',
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    // Save current form data
    updateClientData({
      primaryEmail: formData.email,
      clientType: formData.clientType as 'Individual' | 'Joint'
    });
    
    if (currentStep === totalSteps - 1) {
      // This is the final step - handle completion
      handleComplete();
    } else {
      nextStep();
    }
  };

  const handleComplete = () => {
    // Mock completion process
    console.log('Onboarding completed!', {
      clientData,
      formData
    });
    
    // Show completion message
    alert('Congratulations! Your onboarding has been completed successfully. Your information has been saved and will be reviewed by our team.');
    
    // Redirect to home page
    window.location.href = '/';
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0: // Personal Details
        return (
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Personal Details
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Let's start with your basic information.
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="First Name"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    required
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Last Name"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    required
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    required
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Phone"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    required
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControl fullWidth>
                    <InputLabel>Client Type</InputLabel>
                    <Select
                      value={formData.clientType}
                      label="Client Type"
                      onChange={(e) => handleInputChange('clientType', e.target.value)}
                    >
                      <MenuItem value="Individual">Individual</MenuItem>
                      <MenuItem value="Joint">Joint</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        );
      case 7: // Final step - Goals & Planning
        return (
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                🎉 Congratulations! You're Almost Done
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                You've completed all the required information for your financial planning journey. 
                Click "Complete" below to finalize your onboarding.
              </Typography>
              <Alert severity="success" sx={{ mb: 2 }}>
                <Typography variant="body2">
                  <strong>What happens next?</strong><br/>
                  • Your information will be securely stored<br/>
                  • Our team will review your details<br/>
                  • You'll receive a personalized financial analysis report<br/>
                  • We'll contact you to schedule your consultation
                </Typography>
              </Alert>
            </CardContent>
          </Card>
        );
      default:
        return (
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Step {currentStep + 1}: {steps[currentStep]}
              </Typography>
              <Typography variant="body1" color="text.secondary">
                This step is coming soon. The form content for {steps[currentStep]} will be implemented here.
              </Typography>
            </CardContent>
          </Card>
        );
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          Welcome to PPFS Digital Onboarding
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Complete your financial planning journey with our secure, digital onboarding process.
        </Typography>
      </Box>

      <Stepper activeStep={currentStep} sx={{ mb: 4 }}>
        {steps.map((label, index) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Box sx={{ mb: 4 }}>
        {renderStepContent()}
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Button
          variant="outlined"
          onClick={previousStep}
          disabled={currentStep === 0}
        >
          Previous
        </Button>
        <Button
          variant="contained"
          onClick={handleNext}
          disabled={currentStep === totalSteps - 1}
        >
          {currentStep === totalSteps - 1 ? 'Complete' : 'Next'}
        </Button>
      </Box>
    </Container>
  );
};

export { OnboardingPage };

