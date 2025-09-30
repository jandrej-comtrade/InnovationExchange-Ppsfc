import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';

interface ClientData {
  id: string;
  clientType: 'Individual' | 'Joint';
  status: 'Draft' | 'InProgress' | 'AwaitingSignature' | 'Completed';
  primaryEmail: string;
  secondaryEmail?: string;
  profiles: ClientProfile[];
  kycVerification?: KycVerification;
  needsAnalysis?: NeedsAnalysis;
  documents: DocumentUpload[];
}

interface ClientProfile {
  id: string;
  role: 'Primary' | 'Secondary';
  firstName: string;
  surname: string;
  dateOfBirth: string;
  email: string;
  mobile: string;
  addressLine1: string;
  city: string;
  county: string;
  eircode: string;
  taxResidency: 'Ireland' | 'Other';
  isSmoker: boolean;
  healthStatus: 'Excellent' | 'Good' | 'Fair' | 'Poor' | 'Pre-existing conditions';
}

interface KycVerification {
  status: 'Pending' | 'Verified' | 'Failed' | 'Escalated';
  verified: boolean;
  amlRiskLevel: 'Low' | 'Medium' | 'High';
  livenessCheckPassed: boolean;
}

interface NeedsAnalysis {
  lifeCoverGap: number;
  incomeProtectionGap: number;
  retirementShortfall: number;
  totalAssets: number;
  totalLiabilities: number;
  netWorth: number;
  recommendations: any[];
}

interface DocumentUpload {
  id: string;
  documentType: 'ID' | 'ProofOfAddress' | 'LifePolicy' | 'IllnessPolicy' | 'PensionStatement';
  status: 'Uploaded' | 'Processing' | 'Completed' | 'Failed' | 'RequiresReview';
  originalFilename: string;
  ocrExtractedData?: any;
  ocrVerified: boolean;
}

interface OnboardingContextType {
  clientData: ClientData | null;
  loading: boolean;
  error: string | null;
  currentStep: number;
  totalSteps: number;
  updateClientData: (data: Partial<ClientData>) => void;
  updateProfile: (profileId: string, data: Partial<ClientProfile>) => void;
  nextStep: () => void;
  previousStep: () => void;
  goToStep: (step: number) => void;
  saveProgress: () => Promise<void>;
}

const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined);

export const useOnboarding = () => {
  const context = useContext(OnboardingContext);
  if (context === undefined) {
    throw new Error('useOnboarding must be used within an OnboardingProvider');
  }
  return context;
};

interface OnboardingProviderProps {
  children: React.ReactNode;
}

export const OnboardingProvider: React.FC<OnboardingProviderProps> = ({ children }) => {
  const { clientId } = useParams<{ clientId: string }>();
  const [clientData, setClientData] = useState<ClientData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [totalSteps] = useState(8); // Total number of onboarding steps

  // Load client data on mount
  useEffect(() => {
    const initializeSession = async () => {
      try {
        setLoading(true);
        setError(null);
        
        if (clientId) {
          await loadClientData(clientId);
        } else {
          // If no clientId, create a new session
          const newClientId = `cl_${Date.now()}`;
          
          // Create a new client session
          const mockData: ClientData = {
            id: newClientId,
            clientType: 'Individual',
            status: 'Draft',
            primaryEmail: '',
            profiles: [],
            documents: [],
          };
          
          setClientData(mockData);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to initialize session');
      } finally {
        setLoading(false);
      }
    };
    
    initializeSession();
  }, [clientId]);

  const saveProgress = useCallback(async () => {
    if (!clientData) return;
    
    try {
      // This would typically make an API call to save the client data
      console.log('Saving progress...', clientData);
    } catch (err) {
      console.error('Failed to save progress:', err);
    }
  }, [clientData]);

  // Auto-save functionality
  useEffect(() => {
    if (clientData) {
      const interval = setInterval(() => {
        saveProgress();
      }, 60000); // Auto-save every 60 seconds

      return () => clearInterval(interval);
    }
  }, [clientData, saveProgress]);

  const loadClientData = async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      
      // This would typically make an API call to fetch client data
      // For now, we'll simulate the data structure
      const mockData: ClientData = {
        id,
        clientType: 'Individual',
        status: 'InProgress',
        primaryEmail: 'client@example.com',
        profiles: [],
        documents: [],
      };
      
      setClientData(mockData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load client data');
    } finally {
      setLoading(false);
    }
  };


  const updateClientData = (data: Partial<ClientData>) => {
    setClientData(prev => prev ? { ...prev, ...data } : null);
  };

  const updateProfile = (profileId: string, data: Partial<ClientProfile>) => {
    setClientData(prev => {
      if (!prev) return null;
      
      const updatedProfiles = prev.profiles.map(profile =>
        profile.id === profileId ? { ...profile, ...data } : profile
      );
      
      return { ...prev, profiles: updatedProfiles };
    });
  };

  const nextStep = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const previousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const goToStep = (step: number) => {
    if (step >= 0 && step < totalSteps) {
      setCurrentStep(step);
    }
  };


  const value: OnboardingContextType = {
    clientData,
    loading,
    error,
    currentStep,
    totalSteps,
    updateClientData,
    updateProfile,
    nextStep,
    previousStep,
    goToStep,
    saveProgress,
  };

  return (
    <OnboardingContext.Provider value={value}>
      {children}
    </OnboardingContext.Provider>
  );
};

