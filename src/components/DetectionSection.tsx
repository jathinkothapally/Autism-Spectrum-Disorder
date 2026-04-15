import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Upload, X, ImageIcon, Loader2, CheckCircle2, AlertCircle, RefreshCcw, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface PredictionResult {
  prediction: "Autistic" | "Non-Autistic";
  confidence: number;
}

export default function DetectionSection() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        setError("Please upload a valid image file (JPG, PNG).");
        return;
      }
      setSelectedImage(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResult(null);
      setError(null);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        setError("Please upload a valid image file (JPG, PNG).");
        return;
      }
      setSelectedImage(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResult(null);
      setError(null);
    }
  };

  const reset = () => {
    setSelectedImage(null);
    setPreviewUrl(null);
    setResult(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const analyzeImage = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    setError(null);

    const formData = new FormData();
    formData.append("image", selectedImage);

    try {
      const response = await fetch("/predict", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `Server responded with status ${response.status}`);
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      console.error("Analysis Error:", err);
      if (err instanceof TypeError && err.message === "Failed to fetch") {
        setError("Network error: Could not reach the analysis server. Please check your connection.");
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred during analysis.");
      }
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div 
        className={`bg-card rounded-[32px] border-2 border-dashed ${previewUrl ? 'border-border' : 'border-accent'} p-8 flex flex-col items-center justify-center text-center relative min-h-[280px] transition-colors hover:bg-[#F9FAF7] cursor-pointer`}
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        onClick={() => !previewUrl && fileInputRef.current?.click()}
      >
        {!previewUrl ? (
          <>
            <div className="w-20 h-16 bg-[#EEE] rounded-[20px] mb-4 flex items-center justify-center border border-border">
              <ImageIcon className="w-10 text-accent" />
            </div>
            <p className="text-lg text-primary font-medium">Drag child facial image here</p>
            <p className="text-[13px] text-muted-foreground mt-1">Supports JPG or PNG (Max 5MB)</p>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileSelect}
              accept="image/*"
              className="hidden"
            />
          </>
        ) : (
          <div className="relative w-full max-w-md aspect-video rounded-2xl overflow-hidden border border-border bg-muted/20 flex items-center justify-center">
            <img
              src={previewUrl}
              alt="Preview"
              className="max-h-full max-w-full object-contain"
            />
            <Button
              variant="destructive"
              size="icon"
              className="absolute top-4 right-4 h-8 w-8 rounded-full shadow-lg"
              onClick={(e) => {
                e.stopPropagation();
                reset();
              }}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        )}

        {previewUrl && !result && !isAnalyzing && (
          <Button 
            className="mt-6 bg-primary hover:bg-primary/90 text-white px-8 py-6 rounded-full text-sm font-semibold h-auto"
            onClick={analyzeImage}
          >
            Analyze Image
          </Button>
        )}

        {isAnalyzing && (
          <div className="mt-6 flex items-center gap-2 text-primary font-medium">
            <Loader2 className="h-5 w-5 animate-spin" />
            Processing Analysis...
          </div>
        )}
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-destructive/10 border border-destructive/20 text-destructive text-sm font-medium flex items-center gap-2">
          <AlertCircle className="h-5 w-5" />
          {error}
        </div>
      )}

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <div className="bg-card rounded-[32px] p-6 border border-border flex items-center gap-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center ${result.prediction === "Autistic" ? "bg-destructive/10 text-destructive" : "bg-[#E8F0E8] text-[#7DA87D]"}`}>
                {result.prediction === "Autistic" ? (
                  <AlertCircle className="h-8 w-8" />
                ) : (
                  <CheckCircle2 className="h-8 w-8" />
                )}
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-[1px] text-muted-foreground mb-1">Prediction Outcome</div>
                <div className={`text-2xl font-heading font-normal not-italic ${result.prediction === "Autistic" ? "text-destructive" : "text-[#7DA87D]"}`}>
                  {result.prediction}
                </div>
              </div>
            </div>

            <div className="bg-card rounded-[32px] p-6 border border-border flex items-center gap-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center text-primary">
                <BarChart3 className="h-8 w-8" />
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-[1px] text-muted-foreground mb-1">Confidence Score</div>
                <div className="text-2xl font-heading font-normal not-italic text-primary">
                  {(result.confidence * 100).toFixed(2)}%
                </div>
              </div>
            </div>

            <div className="md:col-span-2 flex justify-center">
              <Button variant="outline" onClick={reset} className="rounded-full px-8">
                <RefreshCcw className="mr-2 h-4 w-4" />
                Analyze Another Image
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
