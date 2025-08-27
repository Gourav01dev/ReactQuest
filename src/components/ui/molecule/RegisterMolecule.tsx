import Image from "next/image";
import React, { useState } from "react";
import Input from "../atom/Input";
import { MdArrowRightAlt } from "react-icons/md";
import { TbUserEdit } from "react-icons/tb";
import Button from "../atom/Button";
import TermsModal from "@/components/TermsModal";
import { RegisterMoleculeProps } from "@/pages/register/types";

const RegisterMolecule: React.FC<RegisterMoleculeProps> = ({
  formData,
  handleChange,
  handleCreateAccount,
  errors,
  isFormValid,
  loading,
}) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div
      className="w-full min-h-screen flex items-center justify-center px-4 py-8 md:py-0 relative bg-black"
      style={{
        backgroundImage: `url('/authBackground.png')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="w-full max-w-2xl text-white rounded-3xl shadow-2xl p-6 md:p-8 bg-black">
        <div className="flex flex-col md:flex-row justify-between items-center mb-2 gap-4 md:gap-0  h-fi">
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold mb-2 text-white">
              Create <span className="text-[#C1C1C1]">your account!</span>
            </h2>
            <p className="text-gray-400 text-sm">
              Sign up to unlock exclusive features.
            </p>
          </div>

          <div className="flex items-center justify-center">
            <div className="rounded-full flex items-center justify-center">
              <Image
                src="/logoWithName.svg"
                alt="logo"
                height={100}
                width={100}
                className="md:h-[80px] md:w-[150px]"
              />
            </div>
          </div>
        </div>

        <div className="h-[1px] bg-[#464545] w-full my-4"></div>

        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="flex-shrink-0 w-26 h-26 bg-[#202020] rounded-lg flex items-center justify-center border-1 border-[#3A3A3A]">
              <TbUserEdit
                height={26}
                width={26}
                strokeWidth={1}
                className="w-full h-[45px] text-[#6C6C6C]"
              />
            </div>

            <div className="flex-1 w-full">
              <Input
                label="Full Name"
                type="text"
                placeholder="Enter your full name"
                value={formData.fullName}
                handleChange={(e) => handleChange("fullName", e.target.value)}
              />
              {errors.fullName && (
                <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between gap-4 sm:gap-8">
            <div className="flex-1 w-full">
              <Input
                label="Username"
                type="text"
                placeholder="Enter your username"
                value={formData.username}
                handleChange={(e) => handleChange("username", e.target.value)}
              />
              {errors.username && (
                <p className="text-red-500 text-xs mt-1">{errors.username}</p>
              )}
            </div>

            <div className="flex-1 w-full">
              <Input
                label="Email Address"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                handleChange={(e) => handleChange("email", e.target.value)}
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between gap-4 sm:gap-8">
            <div className="flex-1 w-full">
              <Input
                label="Password"
                type="password"
                placeholder="Enter password"
                value={formData.password}
                handleChange={(e) => handleChange("password", e.target.value)}
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">{errors.password}</p>
              )}
            </div>

            <div className="flex-1 w-full">
              <Input
                label="Confirm Password"
                type="password"
                placeholder="Confirm password"
                value={formData.confirmPassword}
                handleChange={(e) =>
                  handleChange("confirmPassword", e.target.value)
                }
              />
              {errors.confirmPassword && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.confirmPassword}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between gap-4 sm:gap-8">
            <div className="flex flex-1 items-center gap-2">
              <input
                type="checkbox"
                checked={formData.acceptTerms}
                onChange={(e) => handleChange("acceptTerms", e.target.checked)}
                className="w-4 h-4"
              />
              <p className="text-sm whitespace-nowrap">
                I accept the{" "}
                <span
                  className="text-white underline cursor-pointer"
                  onClick={() => setShowModal(true)}
                >
                  Terms & Conditions
                </span>
              </p>
              <TermsModal
                isOpen={showModal}
                onClose={() => setShowModal(false)}
              />
            </div>

            <Button
              label={"Create Account"}
              onClick={handleCreateAccount}
              loading={loading}
              icon={<MdArrowRightAlt className="text-xl" />}
              iconPosition="right"
              disabled={!isFormValid}
              variant="primary"
              className={`h-12 py-2 flex-1 w-full sm:w-auto rounded-lg font-medium transition-all duration-200 flex items-center gap-2 justify-center p-0 ${
                isFormValid
                  ? "bg-white text-gray-900 hover:bg-gray-100"
                  : "bg-gray-500 text-gray-300 cursor-not-allowed"
              }`}
            />
          </div>

          <div className="h-[1px] bg-[#464545] w-full my-4"></div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-2">
            <p className="text-center text-gray-400 text-sm">
              Already have an account?{" "}
              <a href="/login" className="underline text-white">
                Log in
              </a>
            </p>
            <p className="text-xs text-gray-400">2025 © Demo Panel | FE</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterMolecule;
