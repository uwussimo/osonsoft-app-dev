import {
  Search,
  Code2,
  Cloud,
  Smartphone,
  BarChart2,
  Brain,
  Database,
  LayoutGrid,
  Building2,
  Rocket,
} from "lucide-react";

interface IntegrationsFilterProps {
  categories: string[];
  activeCategory: string;
  searchQuery: string;
  onCategoryChange: (category: string) => void;
  onSearchChange: (query: string) => void;
}

export function IntegrationsFilter({
  activeCategory,
  searchQuery,
  onCategoryChange,
  onSearchChange,
}: IntegrationsFilterProps) {
  return (
    <div className="space-y-8 mb-12">
      {/* Apple-style Search Bar */}
      <div className="relative max-w-[720px] mx-auto">
        <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
          <Search className="text-[#86868B]" size={24} strokeWidth={1.5} />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search integrations..."
          className="w-full h-16 pl-16 pr-6 bg-[#F5F5F7] rounded-2xl text-[19px] placeholder:text-[#86868B] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F] transition-all duration-300"
        />
      </div>

      {/* Category Bar with Icons */}
      <div className="bg-white rounded-2xl p-2 flex items-center gap-2 overflow-x-auto scrollbar-hide">
        <button
          onClick={() => onCategoryChange("all")}
          className={`flex items-center gap-2 px-4 h-12 text-[15px] font-medium rounded-xl transition-all duration-300 ${
            activeCategory === "all"
              ? "bg-[#1D1D1F] text-white shadow-sm"
              : "text-[#1D1D1F] hover:bg-[#F5F5F7]"
          }`}
        >
          <LayoutGrid size={20} strokeWidth={1.5} />
          All
        </button>
        <button
          onClick={() => onCategoryChange("Startup Essentials")}
          className={`flex items-center gap-2 px-4 h-12 text-[15px] font-medium rounded-xl whitespace-nowrap transition-all duration-300 ${
            activeCategory === "Startup Essentials"
              ? "bg-[#1D1D1F] text-white shadow-sm"
              : "text-[#1D1D1F] hover:bg-[#F5F5F7]"
          }`}
        >
          <Rocket size={20} strokeWidth={1.5} />
          Startup
        </button>
        <button
          onClick={() => onCategoryChange("Mobile & Cross-platform")}
          className={`flex items-center gap-2 px-4 h-12 text-[15px] font-medium rounded-xl whitespace-nowrap transition-all duration-300 ${
            activeCategory === "Mobile & Cross-platform"
              ? "bg-[#1D1D1F] text-white shadow-sm"
              : "text-[#1D1D1F] hover:bg-[#F5F5F7]"
          }`}
        >
          <Smartphone size={20} strokeWidth={1.5} />
          Mobile
        </button>
        <button
          onClick={() => onCategoryChange("Web Development")}
          className={`flex items-center gap-2 px-4 h-12 text-[15px] font-medium rounded-xl whitespace-nowrap transition-all duration-300 ${
            activeCategory === "Web Development"
              ? "bg-[#1D1D1F] text-white shadow-sm"
              : "text-[#1D1D1F] hover:bg-[#F5F5F7]"
          }`}
        >
          <Code2 size={20} strokeWidth={1.5} />
          Web
        </button>
        <button
          onClick={() => onCategoryChange("Backend & APIs")}
          className={`flex items-center gap-2 px-4 h-12 text-[15px] font-medium rounded-xl whitespace-nowrap transition-all duration-300 ${
            activeCategory === "Backend & APIs"
              ? "bg-[#1D1D1F] text-white shadow-sm"
              : "text-[#1D1D1F] hover:bg-[#F5F5F7]"
          }`}
        >
          <Database size={20} strokeWidth={1.5} />
          Backend
        </button>
        <button
          onClick={() => onCategoryChange("AI & Machine Learning")}
          className={`flex items-center gap-2 px-4 h-12 text-[15px] font-medium rounded-xl whitespace-nowrap transition-all duration-300 ${
            activeCategory === "AI & Machine Learning"
              ? "bg-[#1D1D1F] text-white shadow-sm"
              : "text-[#1D1D1F] hover:bg-[#F5F5F7]"
          }`}
        >
          <Brain size={20} strokeWidth={1.5} />
          AI & ML
        </button>
        <button
          onClick={() => onCategoryChange("DevOps & Cloud")}
          className={`flex items-center gap-2 px-4 h-12 text-[15px] font-medium rounded-xl whitespace-nowrap transition-all duration-300 ${
            activeCategory === "DevOps & Cloud"
              ? "bg-[#1D1D1F] text-white shadow-sm"
              : "text-[#1D1D1F] hover:bg-[#F5F5F7]"
          }`}
        >
          <Cloud size={20} strokeWidth={1.5} />
          DevOps
        </button>
        <button
          onClick={() => onCategoryChange("Analytics & Monitoring")}
          className={`flex items-center gap-2 px-4 h-12 text-[15px] font-medium rounded-xl whitespace-nowrap transition-all duration-300 ${
            activeCategory === "Analytics & Monitoring"
              ? "bg-[#1D1D1F] text-white shadow-sm"
              : "text-[#1D1D1F] hover:bg-[#F5F5F7]"
          }`}
        >
          <BarChart2 size={20} strokeWidth={1.5} />
          Analytics
        </button>
        <button
          onClick={() => onCategoryChange("CRM & Business")}
          className={`flex items-center gap-2 px-4 h-12 text-[15px] font-medium rounded-xl whitespace-nowrap transition-all duration-300 ${
            activeCategory === "CRM & Business"
              ? "bg-[#1D1D1F] text-white shadow-sm"
              : "text-[#1D1D1F] hover:bg-[#F5F5F7]"
          }`}
        >
          <Building2 size={20} strokeWidth={1.5} />
          Business
        </button>
      </div>
    </div>
  );
}
