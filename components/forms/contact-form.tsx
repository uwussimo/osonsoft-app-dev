import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const budgetRanges = [
  "Under $50K",
  "$50K-$100K",
  "$100K-$250K",
  "$250K-$500K",
  "$500K+",
];

export function ContactForm() {
  return (
    <div className="relative">
      <form className="space-y-6">
        {/* Name fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label 
              htmlFor="firstName" 
              className="text-[14px] font-medium text-[#1D1D1F]"
            >
              First Name
            </label>
            <Input
              id="firstName"
              placeholder="John"
              className="h-11 bg-white/60 backdrop-blur-xl border-[#1D1D1F]/10 focus:border-[#1D1D1F] focus:ring-0 placeholder:text-[#86868B]"
            />
          </div>
          <div className="space-y-2">
            <label 
              htmlFor="lastName" 
              className="text-[14px] font-medium text-[#1D1D1F]"
            >
              Last Name
            </label>
            <Input
              id="lastName"
              placeholder="Smith"
              className="h-11 bg-white/60 backdrop-blur-xl border-[#1D1D1F]/10 focus:border-[#1D1D1F] focus:ring-0 placeholder:text-[#86868B]"
            />
          </div>
        </div>

        {/* Contact fields */}
        <div className="space-y-2">
          <label 
            htmlFor="email" 
            className="text-[14px] font-medium text-[#1D1D1F]"
          >
            Email
          </label>
          <Input
            id="email"
            type="email"
            placeholder="name@example.com"
            className="h-11 bg-white/60 backdrop-blur-xl border-[#1D1D1F]/10 focus:border-[#1D1D1F] focus:ring-0 placeholder:text-[#86868B]"
          />
        </div>

        <div className="space-y-2">
          <label 
            htmlFor="phone" 
            className="text-[14px] font-medium text-[#1D1D1F]"
          >
            Phone Number
          </label>
          <Input
            id="phone"
            type="tel"
            placeholder="(201) 555-0123"
            className="h-11 bg-white/60 backdrop-blur-xl border-[#1D1D1F]/10 focus:border-[#1D1D1F] focus:ring-0 placeholder:text-[#86868B]"
          />
        </div>

        {/* Project details */}
        <div className="space-y-2">
          <label 
            htmlFor="description" 
            className="text-[14px] font-medium text-[#1D1D1F]"
          >
            What do you need help with?
          </label>
          <Textarea
            id="description"
            placeholder="Tell us about your project..."
            className="min-h-[120px] bg-white/60 backdrop-blur-xl border-[#1D1D1F]/10 focus:border-[#1D1D1F] focus:ring-0 placeholder:text-[#86868B] resize-none"
          />
        </div>

        {/* Budget range */}
        <div className="space-y-2">
          <label 
            htmlFor="budget" 
            className="text-[14px] font-medium text-[#1D1D1F]"
          >
            Budget Range
          </label>
          <Select>
            <SelectTrigger 
              id="budget"
              className="h-11 bg-white/60 backdrop-blur-xl border-[#1D1D1F]/10 focus:border-[#1D1D1F] focus:ring-0"
            >
              <SelectValue placeholder="Select your budget range" />
            </SelectTrigger>
            <SelectContent>
              {budgetRanges.map((range) => (
                <SelectItem 
                  key={range} 
                  value={range.toLowerCase().replace(/\s/g, "-")}
                >
                  {range}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Submit button */}
        <Button 
          type="submit"
          className="w-full h-11 text-[15px] font-medium mt-8"
        >
          Submit Request
        </Button>

        {/* Privacy note */}
        <p className="text-[12px] text-[#86868B] text-center mt-4">
          By submitting this form you agree to our{" "}
          <a href="/privacy" className="text-[#1D1D1F] hover:text-[#1D1D1F]/80 transition-colors">
            Privacy Policy
          </a>
          .
        </p>
      </form>
    </div>
  );
}
