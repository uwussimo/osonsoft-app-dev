"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  ChevronLeft,
  Smartphone,
  Globe,
  Code2,
  Brush,
} from "lucide-react";

const projectTypes = [
  {
    id: "mobile",
    icon: Smartphone,
    title: "Mobile App",
    description: "iOS, Android, or Cross-platform app",
  },
  {
    id: "web",
    icon: Globe,
    title: "Web Application",
    description: "Responsive web app or platform",
  },
  {
    id: "custom",
    icon: Code2,
    title: "Custom Software",
    description: "Tailored software solution",
  },
  {
    id: "design",
    icon: Brush,
    title: "UI/UX Design",
    description: "User interface and experience design",
  },
];

const budgetRanges = [
  { id: "small", label: "$10k - $25k", description: "Small project or MVP" },
  { id: "medium", label: "$25k - $50k", description: "Medium-sized project" },
  { id: "large", label: "$50k - $100k", description: "Large project" },
  { id: "enterprise", label: "$100k+", description: "Enterprise solution" },
];

const timeframes = [
  { id: "urgent", label: "ASAP", description: "Within 2 weeks" },
  { id: "normal", label: "Normal", description: "2-4 weeks" },
  { id: "relaxed", label: "Flexible", description: "1-2 months" },
  { id: "planning", label: "Planning Phase", description: "3+ months" },
];

interface Step {
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    title: "Project Type",
    description: "What type of project are you looking to build?",
  },
  {
    title: "Budget Range",
    description: "What's your estimated budget for this project?",
  },
  {
    title: "Timeframe",
    description: "When would you like to start the project?",
  },
  {
    title: "Contact Details",
    description: "How can we get in touch with you?",
  },
];

export default function Estimate() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    projectType: "",
    budget: "",
    timeframe: "",
    name: "",
    email: "",
    phone: "",
    company: "",
    description: "",
  });

  const updateFormData = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log(formData);
  };

  return (
    <main className="min-h-screen bg-[#F5F5F7] pt-32 pb-24">
      <div className="container mx-auto max-w-[980px] px-6">
        <div className="flex flex-col items-center text-center mb-12">
          <h1 className="text-[48px] leading-[1.1] font-semibold tracking-[-0.015em] mb-4">
            Get a Free Estimate
          </h1>
          <p className="text-[21px] leading-[1.4] text-[#86868B] max-w-[580px]">
            Answer a few questions about your project and we&apos;ll provide you
            with an estimated timeline and budget range.
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-between mb-12 relative">
          <div className="absolute top-4 left-0 right-0 h-[2px] bg-[#E5E5E7]">
            <div
              className="h-full bg-[#1D1D1F] transition-all duration-300"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            />
          </div>

          {steps.map((step, index) => (
            <div
              key={step.title}
              className={`relative flex flex-col items-center ${
                index <= currentStep ? "text-[#1D1D1F]" : "text-[#86868B]"
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-[15px] font-medium mb-2 transition-colors duration-300 ${
                  index <= currentStep
                    ? "bg-[#1D1D1F] text-white"
                    : "bg-[#E5E5E7] text-[#86868B]"
                }`}
              >
                {index + 1}
              </div>
              <div className="text-[13px] font-medium whitespace-nowrap">
                {step.title}
              </div>
            </div>
          ))}
        </div>

        {/* Form Steps */}
        <div className="bg-white rounded-2xl p-8 mb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-[28px] font-semibold tracking-[-0.015em] text-[#1D1D1F] mb-2">
                {steps[currentStep].title}
              </h2>
              <p className="text-[17px] text-[#86868B] mb-8">
                {steps[currentStep].description}
              </p>

              {currentStep === 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {projectTypes.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => updateFormData("projectType", type.id)}
                      className={`flex items-start gap-4 p-6 rounded-xl border-2 transition-all duration-300 text-left ${
                        formData.projectType === type.id
                          ? "border-[#1D1D1F] bg-[#1D1D1F]/[0.02]"
                          : "border-[#E5E5E7] hover:border-[#1D1D1F]/50"
                      }`}
                    >
                      <div className="w-12 h-12 rounded-xl bg-[#1D1D1F] text-white flex items-center justify-center flex-shrink-0">
                        <type.icon size={24} strokeWidth={1.5} />
                      </div>
                      <div>
                        <div className="text-[17px] font-medium text-[#1D1D1F] mb-1">
                          {type.title}
                        </div>
                        <div className="text-[15px] text-[#86868B]">
                          {type.description}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {currentStep === 1 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {budgetRanges.map((range) => (
                    <button
                      key={range.id}
                      onClick={() => updateFormData("budget", range.id)}
                      className={`p-6 rounded-xl border-2 transition-all duration-300 text-left ${
                        formData.budget === range.id
                          ? "border-[#1D1D1F] bg-[#1D1D1F]/[0.02]"
                          : "border-[#E5E5E7] hover:border-[#1D1D1F]/50"
                      }`}
                    >
                      <div className="text-[17px] font-medium text-[#1D1D1F] mb-1">
                        {range.label}
                      </div>
                      <div className="text-[15px] text-[#86868B]">
                        {range.description}
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {currentStep === 2 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {timeframes.map((time) => (
                    <button
                      key={time.id}
                      onClick={() => updateFormData("timeframe", time.id)}
                      className={`p-6 rounded-xl border-2 transition-all duration-300 text-left ${
                        formData.timeframe === time.id
                          ? "border-[#1D1D1F] bg-[#1D1D1F]/[0.02]"
                          : "border-[#E5E5E7] hover:border-[#1D1D1F]/50"
                      }`}
                    >
                      <div className="text-[17px] font-medium text-[#1D1D1F] mb-1">
                        {time.label}
                      </div>
                      <div className="text-[15px] text-[#86868B]">
                        {time.description}
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {currentStep === 3 && (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[15px] font-medium text-[#1D1D1F] mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => updateFormData("name", e.target.value)}
                        className="w-full h-12 px-4 rounded-xl border-2 border-[#E5E5E7] focus:border-[#1D1D1F] transition-colors duration-300"
                        placeholder="Your full name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[15px] font-medium text-[#1D1D1F] mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          updateFormData("email", e.target.value)
                        }
                        className="w-full h-12 px-4 rounded-xl border-2 border-[#E5E5E7] focus:border-[#1D1D1F] transition-colors duration-300"
                        placeholder="your@email.com"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[15px] font-medium text-[#1D1D1F] mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          updateFormData("phone", e.target.value)
                        }
                        className="w-full h-12 px-4 rounded-xl border-2 border-[#E5E5E7] focus:border-[#1D1D1F] transition-colors duration-300"
                        placeholder="Your phone number"
                      />
                    </div>
                    <div>
                      <label className="block text-[15px] font-medium text-[#1D1D1F] mb-2">
                        Company
                      </label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) =>
                          updateFormData("company", e.target.value)
                        }
                        className="w-full h-12 px-4 rounded-xl border-2 border-[#E5E5E7] focus:border-[#1D1D1F] transition-colors duration-300"
                        placeholder="Company name"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[15px] font-medium text-[#1D1D1F] mb-2">
                      Project Description
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) =>
                        updateFormData("description", e.target.value)
                      }
                      className="w-full h-32 p-4 rounded-xl border-2 border-[#E5E5E7] focus:border-[#1D1D1F] transition-colors duration-300 resize-none"
                      placeholder="Tell us about your project..."
                      required
                    />
                  </div>
                </form>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <button
            onClick={prevStep}
            className={`flex items-center gap-2 text-[15px] font-medium ${
              currentStep === 0
                ? "text-[#86868B] cursor-not-allowed"
                : "text-[#1D1D1F] hover:text-[#86868B]"
            } transition-colors duration-300`}
            disabled={currentStep === 0}
          >
            <ChevronLeft size={20} strokeWidth={1.5} />
            Previous
          </button>

          {currentStep === steps.length - 1 ? (
            <button
              onClick={handleSubmit}
              className="flex items-center gap-2 h-12 px-8 text-[15px] font-medium text-white bg-[#1D1D1F] rounded-full transition-colors duration-300 hover:bg-[#2D2D2F]"
            >
              Submit Estimate Request
            </button>
          ) : (
            <button
              onClick={nextStep}
              className="flex items-center gap-2 text-[15px] font-medium text-[#1D1D1F] hover:text-[#86868B] transition-colors duration-300"
            >
              Next
              <ChevronRight size={20} strokeWidth={1.5} />
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
