export interface FormData {
    email: string;
    password: string;
    rememberMe: boolean;
}

export interface LoginMoleculeProps {
    formData: FormData;
    handleChange: (key: keyof FormData, value: string | boolean) => void;
    handleLogin: () => void;
    handleCreateAccount: () => void;
    
}


export type LoginFormData = {
  email: string;
  password: string;
  rememberMe: boolean;
};

export type LoginErrors = Partial<Record<keyof LoginFormData, string>>;

export type ExtendedLoginMoleculeProps = LoginMoleculeProps & {
  errors: LoginErrors;
  isFormValid: boolean;
};
