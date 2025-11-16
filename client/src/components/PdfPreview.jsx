import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileCheck, RotateCcw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import jsPDF from "jspdf";
import "jspdf-autotable";
import bbmpLogo from "@assets/stock_images/bbmp_bengaluru_logo__2da18202.jpg";

function generateKathaNumber() {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numbers = "0123456789";
  
  let kathaNumber = "KTH-";
  
  for (let i = 0; i < 3; i++) {
    kathaNumber += letters.charAt(Math.floor(Math.random() * letters.length));
  }
  
  kathaNumber += "-";
  
  for (let i = 0; i < 6; i++) {
    kathaNumber += numbers.charAt(Math.floor(Math.random() * numbers.length));
  }
  
  return kathaNumber;
}

export default function PdfPreview({ formData, onReset, onKathaGenerated }) {
  const [kathaNumber, setKathaNumber] = useState("");
  const [generatedDate, setGeneratedDate] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    const number = generateKathaNumber();
    const date = new Date().toLocaleString("en-IN", {
      dateStyle: "long",
      timeStyle: "short",
    });
    setKathaNumber(number);
    setGeneratedDate(date);
  }, []);

  const generateKathaMutation = useMutation({
    mutationFn: async (data) => {
      const res = await apiRequest("POST", "/api/katha", data);
      return await res.json();
    },
    onSuccess: (data) => {
      onKathaGenerated(data);
      toast({
        title: "e-Katha Generated Successfully",
        description: `Katha Number: ${data.kathaNumber}`,
      });
    },
    onError: (error) => {
      console.error("Katha generation error:", error);
      toast({
        title: "Error",
        description: "Failed to generate e-Katha. Please try again.",
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    if (kathaNumber && !generateKathaMutation.data) {
      generateKathaMutation.mutate({
        kathaNumber,
        ...formData,
      });
    }
  }, [kathaNumber]);

  const downloadPDF = () => {
    const doc = new jsPDF();
    
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    
    doc.setFillColor(240, 240, 240);
    doc.rect(0, 0, pageWidth, 40, "F");
    
    const img = new Image();
    img.src = bbmpLogo;
    
    img.onload = () => {
      doc.addImage(img, "JPEG", 15, 8, 25, 25);
      
      doc.setFontSize(20);
      doc.setFont("helvetica", "bold");
      doc.text("BBMP e-Katha Certificate", pageWidth / 2, 20, { align: "center" });
      
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      doc.text("Bruhat Bengaluru Mahanagara Palike", pageWidth / 2, 28, { align: "center" });
      
      doc.setFontSize(12);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(0, 100, 0);
      doc.text(`Katha Number: ${kathaNumber}`, pageWidth / 2, 50, { align: "center" });
      
      doc.setFontSize(9);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(100, 100, 100);
      doc.text(`Generated on: ${generatedDate}`, pageWidth / 2, 58, { align: "center" });
      
      doc.setTextColor(0, 0, 0);
      
      const tableData = [
        ["Full Name", formData.name],
        ["Phone Number", formData.phone],
        ["Property ID", formData.propertyId],
        ["Property Address", formData.address],
      ];
      
      doc.autoTable({
        startY: 70,
        head: [["Field", "Details"]],
        body: tableData,
        theme: "grid",
        headStyles: {
          fillColor: [34, 139, 34],
          textColor: 255,
          fontSize: 11,
          fontStyle: "bold",
        },
        bodyStyles: {
          fontSize: 10,
        },
        columnStyles: {
          0: { cellWidth: 50, fontStyle: "bold" },
          1: { cellWidth: 130 },
        },
      });
      
      const finalY = doc.lastAutoTable.finalY || 70;
      
      doc.setFontSize(8);
      doc.setTextColor(100, 100, 100);
      doc.text(
        "This is a computer-generated e-Katha certificate. No signature is required.",
        pageWidth / 2,
        finalY + 20,
        { align: "center" }
      );
      
      doc.setDrawColor(34, 139, 34);
      doc.setLineWidth(0.5);
      doc.rect(10, finalY + 30, pageWidth - 20, 20);
      
      doc.setFontSize(9);
      doc.setTextColor(0, 100, 0);
      doc.setFont("helvetica", "bold");
      doc.text("Official Seal", pageWidth / 2, finalY + 38, { align: "center" });
      doc.setFont("helvetica", "normal");
      doc.text("BBMP e-Katha System", pageWidth / 2, finalY + 44, { align: "center" });
      
      doc.setFontSize(7);
      doc.setTextColor(150, 150, 150);
      doc.text(
        `Document ID: ${kathaNumber} | Page 1 of 1`,
        pageWidth / 2,
        pageHeight - 10,
        { align: "center" }
      );
      
      doc.save(`e-Katha-${kathaNumber}.pdf`);
      
      toast({
        title: "PDF Downloaded",
        description: `e-Katha-${kathaNumber}.pdf has been downloaded successfully.`,
      });
    };
    
    img.onerror = () => {
      doc.setFontSize(20);
      doc.setFont("helvetica", "bold");
      doc.text("BBMP e-Katha Certificate", pageWidth / 2, 20, { align: "center" });
      
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      doc.text("Bruhat Bengaluru Mahanagara Palike", pageWidth / 2, 28, { align: "center" });
      
      doc.setFontSize(12);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(0, 100, 0);
      doc.text(`Katha Number: ${kathaNumber}`, pageWidth / 2, 50, { align: "center" });
      
      doc.setFontSize(9);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(100, 100, 100);
      doc.text(`Generated on: ${generatedDate}`, pageWidth / 2, 58, { align: "center" });
      
      doc.setTextColor(0, 0, 0);
      
      const tableData = [
        ["Full Name", formData.name],
        ["Phone Number", formData.phone],
        ["Property ID", formData.propertyId],
        ["Property Address", formData.address],
      ];
      
      doc.autoTable({
        startY: 70,
        head: [["Field", "Details"]],
        body: tableData,
        theme: "grid",
        headStyles: {
          fillColor: [34, 139, 34],
          textColor: 255,
          fontSize: 11,
          fontStyle: "bold",
        },
        bodyStyles: {
          fontSize: 10,
        },
        columnStyles: {
          0: { cellWidth: 50, fontStyle: "bold" },
          1: { cellWidth: 130 },
        },
      });
      
      const finalY = doc.lastAutoTable.finalY || 70;
      
      doc.setFontSize(8);
      doc.setTextColor(100, 100, 100);
      doc.text(
        "This is a computer-generated e-Katha certificate. No signature is required.",
        pageWidth / 2,
        finalY + 20,
        { align: "center" }
      );
      
      doc.save(`e-Katha-${kathaNumber}.pdf`);
      
      toast({
        title: "PDF Downloaded",
        description: `e-Katha-${kathaNumber}.pdf has been downloaded successfully.`,
      });
    };
  };

  const isGenerating = generateKathaMutation.isPending;
  const hasError = generateKathaMutation.isError;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            {isGenerating ? (
              <Download className="h-6 w-6 animate-spin text-primary" data-testid="icon-loading" />
            ) : (
              <FileCheck className="h-6 w-6 text-primary" data-testid="icon-success" />
            )}
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-foreground" data-testid="text-success-title">
              {isGenerating ? "Generating e-Katha..." : "e-Katha Generated Successfully!"}
            </h2>
            <p className="text-sm text-muted-foreground" data-testid="text-success-subtitle">
              {isGenerating
                ? "Please wait while we process your certificate"
                : "Your property certificate is ready to download"}
            </p>
          </div>
        </div>
        <Button variant="outline" onClick={onReset} disabled={isGenerating} data-testid="button-start-new">
          <RotateCcw className="mr-2 h-4 w-4" />
          Start New
        </Button>
      </div>

      {hasError && (
        <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <p className="font-medium text-destructive" data-testid="text-error-message">
                Failed to generate e-Katha certificate
              </p>
              <p className="mt-1 text-sm text-destructive/80" data-testid="text-error-description">
                There was an error processing your request. Please try again.
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => generateKathaMutation.mutate({ kathaNumber, ...formData })}
              data-testid="button-retry"
            >
              Retry
            </Button>
          </div>
        </div>
      )}

      <Card className="overflow-hidden bg-white dark:bg-card shadow-lg">
        <div className="border-b bg-muted/30 p-6">
          <div className="flex items-center gap-4">
            <img
              src={bbmpLogo}
              alt="BBMP Logo"
              className="h-16 w-auto object-contain"
              data-testid="img-pdf-logo"
            />
            <div>
              <h3 className="text-xl font-bold text-foreground" data-testid="text-pdf-title">
                BBMP e-Katha Certificate
              </h3>
              <p className="text-sm text-muted-foreground" data-testid="text-pdf-org">
                Bruhat Bengaluru Mahanagara Palike
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6 p-8">
          <div className="space-y-2 text-center">
            <p className="text-sm font-medium text-muted-foreground" data-testid="text-katha-label">
              Katha Number
            </p>
            <p className="text-2xl font-bold text-primary" data-testid="text-katha-number">
              {kathaNumber}
            </p>
            <p className="text-xs text-muted-foreground" data-testid="text-generated-date">
              Generated on: {generatedDate}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground" data-testid="label-name">
                Full Name
              </p>
              <p className="text-base font-medium text-foreground" data-testid="value-name">
                {formData.name}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground" data-testid="label-phone">
                Phone Number
              </p>
              <p className="text-base font-medium text-foreground" data-testid="value-phone">
                {formData.phone}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground" data-testid="label-property-id">
                Property ID
              </p>
              <p className="text-base font-medium text-foreground" data-testid="value-property-id">
                {formData.propertyId}
              </p>
            </div>

            <div className="space-y-2 md:col-span-2">
              <p className="text-sm font-medium text-muted-foreground" data-testid="label-address">
                Property Address
              </p>
              <p className="text-base font-medium text-foreground" data-testid="value-address">
                {formData.address}
              </p>
            </div>
          </div>

          <div className="rounded-lg border bg-muted/50 p-4 text-center">
            <p className="text-xs text-muted-foreground" data-testid="text-certificate-note">
              This is a computer-generated e-Katha certificate. No signature is required.
            </p>
          </div>
        </div>
      </Card>

      <div className="flex justify-center">
        <Button
          size="lg"
          onClick={downloadPDF}
          className="w-full md:w-auto"
          disabled={isGenerating || hasError}
          data-testid="button-download-pdf"
        >
          <Download className="mr-2 h-5 w-5" />
          {isGenerating ? "Generating..." : "Download PDF Certificate"}
        </Button>
      </div>
    </div>
  );
}
