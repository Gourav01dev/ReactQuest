"use client";

import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useAuth } from "@/contexts/AuthContext";
import LoginMolecule from "@/components/ui/molecule/LoginMolecule";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { AxiosError } from "axios";
import { LoginFormValues, LoginSchema } from "./schema";
import { useState } from "react";

const Login = () => {
  const router = useRouter();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(LoginSchema),
    mode: "onChange",
    defaultValues: { email: "", password: "", rememberMe: false },
  });

  const onSubmit = handleSubmit(async (values) => {
    if (loading) return;

    setLoading(true);

    try {
      await login({ email: values.email, password: values.password });
      toast.success("Login successful!");
      router.push("/");
    } catch (error: unknown) {
      if (error instanceof AxiosError) {
        const msg =
          error.response?.data?.error || error.message || "Login failed";
        toast.error(msg);
        return;
      }
      const msg = (error as any)?.message || "Something went wrong.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  });

  return (
    <LoginMolecule
      control={control}
      errors={errors}
      isFormValid={isValid}
      handleLogin={onSubmit}
      loading={loading}
    />
  );
};

export default Login;
