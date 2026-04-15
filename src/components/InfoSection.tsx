import { Info } from "lucide-react";

export default function InfoSection() {
  return (
    <>
      <div className="bg-card rounded-[32px] p-7 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-border flex-1">
        <h3 className="text-lg text-primary mb-3 font-heading font-normal not-italic">Understanding ASD</h3>
        <p className="text-sm leading-relaxed text-muted-foreground mb-4">
          Facial morphology and micro-expressions in early childhood provide key biometric indicators for ASD detection.
        </p>
        <p className="text-sm leading-relaxed text-muted-foreground mb-4">
          Our system utilizes the VGG19 Deep Learning architecture, fine-tuned for high-sensitivity facial feature extraction in clinical settings.
        </p>
        <div className="inline-block bg-secondary px-2.5 py-1 rounded-md text-[11px] font-bold text-primary uppercase">
          Powered by VGG19
        </div>
      </div>

      <div className="bg-card rounded-[32px] p-7 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-border min-h-[120px]">
        <h3 className="text-lg text-primary mb-3 font-heading font-normal not-italic">Clinical Support</h3>
        <p className="text-sm leading-relaxed text-muted-foreground m-0">
          This tool is designed for preliminary screening only and should be followed by professional pediatric evaluation.
        </p>
      </div>
    </>
  );
}
