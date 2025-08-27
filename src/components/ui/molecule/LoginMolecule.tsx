import React from "react";
import Image from "next/image";
import { FiSend } from "react-icons/fi";
import { FaLock } from "react-icons/fa";
import Button from "../atom/Button";
import Input from "../atom/Input";

import { Control, Controller, FieldErrors } from "react-hook-form";
import { LoginFormValues } from "@/pages/login/schema";
import { useRouter } from "next/navigation";

type Props = {
  control: Control<LoginFormValues>;
  errors: FieldErrors<LoginFormValues>;
  isFormValid: boolean;
  handleLogin: (e?: React.FormEvent) => void;
  loading: boolean;
};

const LoginMolecule: React.FC<Props> = ({
  control,
  errors,
  isFormValid,
  handleLogin,
  loading,
}) => {

  const router = useRouter();

  return (
    <div>
      <div
        className="w-full h-screen flex items-center justify-center px-4 relative"
        style={{
          backgroundImage: `url('/authBackground.png')`,
          backgroundSize: "100% 100%",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <form
          onSubmit={handleLogin}
          className="w-full max-w-[350px] text-white rounded-2xl shadow-2xl p-8 mt-8 mb-8 bg-black"
          noValidate
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="rounded-full flex items-center justify-center">
              <Image src="/logoWithName.svg" alt="" height={150} width={150} />
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-2 text-white">
              Log in <span className="text-[#C1C1C1]">to your account!</span>
            </h2>
            <p className="text-gray-400 text-sm">
              Enter your email and password to login
            </p>
          </div>

          <div className="space-y-4">
            {/* Email */}
            <div>
              <Controller
                name="email"
                control={control}
                render={({ field: { value, onChange } }) => (
                  <Input
                    type="email"
                    placeholder="Enter email address..."
                    value={value}
                    handleChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      onChange(e.target.value)
                    }
                    icons={<FiSend size={22} />}
                  />
                )}
              />
              {errors.email?.message && (
                <p className="text-red-500 text-xs mt-1">
                  {String(errors.email.message)}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <Controller
                name="password"
                control={control}
                render={({ field: { value, onChange } }) => (
                  <Input
                    type="password"
                    placeholder="Enter Password..."
                    value={value}
                    handleChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      onChange(e.target.value)
                    }
                    icons={<FaLock size={22} />}
                  />
                )}
              />
              {errors.password?.message && (
                <p className="text-red-500 text-xs mt-1">
                  {String(errors.password.message)}
                </p>
              )}
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Controller
                  name="rememberMe"
                  control={control}
                  render={({ field: { value, onChange } }) => (
                    <>
                      <input
                        type="checkbox"
                        id="remember"
                        checked={!!value}
                        onChange={(e) => onChange(e.target.checked)}
                        className="w-4 h-4 bg-gray-800 border-gray-600 rounded"
                      />
                      <label
                        htmlFor="remember"
                        className="text-sm text-white cursor-pointer"
                      >
                        Remember me
                      </label>
                    </>
                  )}
                />
              </div>
              <a
                href="#"
                className="text-sm text-gray-400 hover:text-white transition-colors"
              >
                Forgot Password?
              </a>
            </div>

            <Button
              label="Sign In To Account"
              type="submit"
              variant="primary"
              disabled={!isFormValid}
              loading={loading}
            />

            <div className="text-center space-y-4">
              <p className="text-gray-400 text-sm">
                Don&apos;t have an account?
              </p>
              <Button
                label="Create New Account"
                onClick={() => router.push("/register")}
                variant="secondary"
              />
            </div>
          </div>

          <div className="mt-4 text-center">
            <p className="text-xs text-gray-400">2025 © Demo Panel | FE</p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginMolecule;
