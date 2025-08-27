export interface RegisterErrors {
  [key: string]: string;
}

export interface RegisterFormData {
  fullName: string;
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

export interface RegisterMoleculeProps {
  formData: RegisterFormData;
  handleChange: (key: keyof RegisterFormData, value: string | boolean) => void;
  handleCreateAccount: () => void;
  errors: Record<string, string>;
  isFormValid: boolean;
  loading?: boolean;
}
