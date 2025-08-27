import React from "react";
import Button from "./ui/atom/Button";


type TermsModalProps = {
  isOpen: boolean;
  onClose: () => void;
};
const TermsModal = ({ isOpen, onClose }: TermsModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white w-full max-w-lg p-6 rounded-2xl shadow-lg relative">
        <h2 className="text-xl font-semibold mb-4 text-black">Terms
          <span className="text-[#505050]">
            {" "}  & Conditions
          </span>
        </h2>
        <div className="text-gray-700 text-sm space-y-4 max-h-[60vh] overflow-y-auto pr-2">
          <p>
            These are the Terms and Conditions governing the use of this Service
            and the agreement that operates between You and the Company. These Terms
            and Conditions set out the rights and obligations of all users regarding
            the use of the Service.
          </p>
          <p>
            Your access to and use of the Service is conditioned on Your acceptance
            of and compliance with these Terms and Conditions. These Terms and
            Conditions apply to all visitors, users and others who access or use the
            Service.
          </p>
          <p>
            By accessing or using the Service You agree to be bound by these Terms
            and Conditions. If You disagree with any part of these Terms and
            Conditions then You may not access the Service.
          </p>
          <p>
            You represent that you are over the age of 18. The Company does not
            permit those under 18 to use the Service.
          </p>
          <p>
            Your access to and use of the Service is also conditioned on Your
            acceptance of and compliance with the Privacy Policy of the Company.
            Our Privacy Policy describes Our policies and procedures on the
            collection, use and disclosure of Your personal information when You
            use the Application or the Website and tells You about Your privacy
            rights and how the law protects You. Please read Our Privacy Policy
            carefully before using Our Service.
          </p>
        </div>

        <div className="mt-6 flex justify-start">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition"
          >
            Close
          </button>
        
        </div>
      </div>
    </div>
  );
};

export default TermsModal;
