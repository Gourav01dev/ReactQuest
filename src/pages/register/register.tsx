"use client";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import RegisterMolecule from "@/components/ui/molecule/RegisterMolecule";
import toast from "react-hot-toast";
import { useAuth } from "@/contexts/AuthContext";
import { useState } from "react";

const registerSchema = z
  .object({
    fullName: z.string().min(3, "Full name must be at least 3 characters."),
    username: z
      .string()
      .min(3, "Username must be at least 3 characters")
      .max(20, "Username must be less than 20 characters")
      .regex(
        /^[a-zA-Z0-9_]+$/,
        "Username can only contain letters, numbers, and underscores"
      ),
    email: z.string().email("Enter a valid email address."),
    password: z.string().min(6, "Password must be at least 6 characters."),
    confirmPassword: z.string(),
    acceptTerms: z
      .boolean()
      .refine((val) => val === true, "You must accept the Terms & Conditions."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export type RegisterFormData = z.infer<typeof registerSchema>;

const Register = () => {
  const { register: registerUser } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const {
    watch,
    setValue,
    formState: { errors, isValid },
    handleSubmit,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: "onChange",
    defaultValues: {
      fullName: "",
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
      acceptTerms: false,
    },
  });

  const formData = watch();

  const handleChange = (
    key: keyof RegisterFormData,
    value: string | boolean
  ) => {
    setValue(key, value, { shouldValidate: true });
  };

  const onSubmit = async (data: RegisterFormData) => {
    if (loading) return;
    setLoading(true);

    try {
      await registerUser({
        name: data.fullName,
        username: data.username,
        email: data.email,
        password: data.password,
      });
      router.push("/");
      toast.success("Account created successfully!");
    } catch (error) {
      toast.error("Registration failed. Please try again.");
      console.error("Registration failed:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatErrors = () => {
    const formattedErrors: Record<string, string> = {};
    Object.entries(errors).forEach(([key, error]) => {
      if (error?.message) {
        formattedErrors[key] = error.message;
      }
    });
    return formattedErrors;
  };

  return (
    <RegisterMolecule
      formData={formData}
      handleChange={handleChange}
      handleCreateAccount={handleSubmit(onSubmit)}
      errors={formatErrors()}
      isFormValid={isValid}
      loading={loading}
    />
  );
};

export default Register;
