import { Brain } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Navbar() {
  return (
    <header className="px-10 py-6 bg-transparent flex justify-between items-end">
      <div>
        <h1 className="text-[28px] text-primary font-heading font-normal leading-tight not-italic">
          Autism Spectrum Disorder Detection
        </h1>
        <p className="text-[13px] text-muted-foreground uppercase tracking-[1px] mt-1">
          Facial Expression Analysis Platform
        </p>
      </div>
      <Badge className="bg-accent hover:bg-accent/90 text-white px-3.5 py-1.5 rounded-full text-[12px] font-semibold tracking-[0.5px] border-none">
        VGG19 Model Accuracy: 98.2%
      </Badge>
    </header>
  );
}
