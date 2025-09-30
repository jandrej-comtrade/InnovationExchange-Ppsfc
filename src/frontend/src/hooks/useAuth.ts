import { useAuth as useAuthContext } from '../contexts/MockAuthContext';

export const useAuth = () => {
  return useAuthContext();
};

