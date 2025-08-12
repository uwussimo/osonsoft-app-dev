"use client";

import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { TeamMember } from "@/types/team";

interface TeamModalProps {
  isOpen: boolean;
  onClose: () => void;
  teamMembers: TeamMember[];
}

export function TeamModal({ isOpen, onClose, teamMembers }: TeamModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-[720px] p-0">
        <div className="p-6 bg-[#F5F5F7] border-b border-[#86868B]/10">
          <h2 className="text-[28px] font-semibold tracking-[-0.015em] text-[#1D1D1F]">
            Our Dedicated Team
          </h2>
          <p className="text-[17px] text-[#86868B] mt-2">
            Meet the talented individuals who make it all happen.
          </p>
        </div>

        <ScrollArea className="max-h-[60vh]">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 p-6">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="group relative bg-[#F5F5F7] rounded-xl p-4 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 relative rounded-lg overflow-hidden bg-[#1D1D1F] flex-shrink-0">
                    <div className="absolute inset-0 bg-gradient-to-b from-black/0 to-black/10" />
                    <div className="w-full h-full flex items-center justify-center text-white text-[15px] font-medium">
                      {member.name
                        .split(" ")
                        .map((n: string) => n[0])
                        .join("")}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-[#1D1D1F]">
                      {member.name}
                    </h3>
                    <p className="text-[13px] font-medium text-[#86868B]">
                      {member.role}
                    </p>
                    <p className="text-[13px] text-[#86868B] mt-2 line-clamp-2">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
