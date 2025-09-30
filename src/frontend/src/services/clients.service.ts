import api from './api';

export interface CreateClientRequest {
  clientType: 'Individual' | 'Joint';
  primaryEmail: string;
  secondaryEmail?: string;
  crmId?: string;
}

export interface Client {
  id: string;
  clientType: 'Individual' | 'Joint';
  status: 'Draft' | 'InProgress' | 'AwaitingSignature' | 'Completed';
  primaryEmail: string;
  secondaryEmail?: string;
  crmId?: string;
  createdBy: string;
  createdAt: string;
  lastActivity: string;
  sessionExpiry?: string;
  profiles?: ClientProfile[];
  kycVerification?: any;
  documents?: any[];
  needsAnalyses?: any[];
  goals?: any[];
  employments?: any[];
  incomes?: any[];
  assets?: any[];
  liabilities?: any[];
  protectionPolicies?: any[];
  pensionSchemes?: any[];
}

export interface ClientProfile {
  id: string;
  clientId: string;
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
  createdAt: string;
  updatedAt: string;
}

export interface ClientStats {
  total: number;
  byStatus: Record<string, number>;
  byType: Record<string, number>;
}

class ClientsService {
  async createClient(clientData: CreateClientRequest): Promise<Client> {
    try {
      const response = await api.post('/clients', clientData);
      return response.data;
    } catch (error: any) {
      console.error('Error creating client:', error);
      throw new Error(error.response?.data?.message || 'Failed to create client');
    }
  }

  async getClients(createdBy?: string): Promise<Client[]> {
    try {
      const params = createdBy ? { createdBy } : {};
      const response = await api.get('/clients', { params });
      return response.data;
    } catch (error: any) {
      console.error('Error fetching clients:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch clients');
    }
  }

  async getClient(id: string): Promise<Client> {
    try {
      const response = await api.get(`/clients/${id}`);
      return response.data;
    } catch (error: any) {
      console.error('Error fetching client:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch client');
    }
  }

  async updateClient(id: string, clientData: Partial<Client>): Promise<Client> {
    try {
      const response = await api.patch(`/clients/${id}`, clientData);
      return response.data;
    } catch (error: any) {
      console.error('Error updating client:', error);
      throw new Error(error.response?.data?.message || 'Failed to update client');
    }
  }

  async deleteClient(id: string): Promise<void> {
    try {
      await api.delete(`/clients/${id}`);
    } catch (error: any) {
      console.error('Error deleting client:', error);
      throw new Error(error.response?.data?.message || 'Failed to delete client');
    }
  }

  async getClientStats(): Promise<ClientStats> {
    try {
      const response = await api.get('/clients/stats');
      return response.data;
    } catch (error: any) {
      console.error('Error fetching client stats:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch client statistics');
    }
  }

  async createClientProfile(clientId: string, profileData: Partial<ClientProfile>): Promise<ClientProfile> {
    try {
      const response = await api.post(`/clients/${clientId}/profiles`, profileData);
      return response.data;
    } catch (error: any) {
      console.error('Error creating client profile:', error);
      throw new Error(error.response?.data?.message || 'Failed to create client profile');
    }
  }

  async updateClientProfile(clientId: string, profileId: string, profileData: Partial<ClientProfile>): Promise<ClientProfile> {
    try {
      const response = await api.patch(`/clients/${clientId}/profiles/${profileId}`, profileData);
      return response.data;
    } catch (error: any) {
      console.error('Error updating client profile:', error);
      throw new Error(error.response?.data?.message || 'Failed to update client profile');
    }
  }

  async extendSession(clientId: string): Promise<Client> {
    try {
      const response = await api.post(`/clients/${clientId}/extend-session`);
      return response.data;
    } catch (error: any) {
      console.error('Error extending session:', error);
      throw new Error(error.response?.data?.message || 'Failed to extend session');
    }
  }
}

export const clientsService = new ClientsService();
