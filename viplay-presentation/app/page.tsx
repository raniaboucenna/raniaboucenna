"use client";

import { useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import CoverPage from "./components/CoverPage";
import PresentationSection from "./components/PresentationSection";
import ValuesSection from "./components/ValuesSection";
import MissionVisionSection from "./components/MissionVisionSection";
import TeamSection from "./components/TeamSection";
import ProductsServicesSection from "./components/ProductsServicesSection";
import Footer from "./components/Footer";

export default function Home() {
  const contentRef = useRef<HTMLDivElement>(null);

  const exportToPDF = async () => {
    if (!contentRef.current) return;

    // Show loading state
    const button = document.getElementById("export-btn");
    if (button) {
      button.textContent = "Génération en cours...";
      button.setAttribute("disabled", "true");
    }

    try {
      const sections = contentRef.current.children;
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      for (let i = 0; i < sections.length; i++) {
        const section = sections[i] as HTMLElement;
        
        // Capture the section as canvas
        const canvas = await html2canvas(section, {
          scale: 2,
          useCORS: true,
          logging: false,
          backgroundColor: "#faf9f6",
        });

        const imgData = canvas.toDataURL("image/png");
        const imgWidth = pdfWidth;
        const imgHeight = (canvas.height * pdfWidth) / canvas.width;

        // Add new page if not the first section
        if (i > 0) {
          pdf.addPage();
        }

        // If image is taller than page, fit it to page height
        if (imgHeight > pdfHeight) {
          const ratio = pdfHeight / imgHeight;
          pdf.addImage(imgData, "PNG", 0, 0, imgWidth * ratio, pdfHeight);
        } else {
          pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
        }
      }

      pdf.save("ViPlay-Presentation.pdf");
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Une erreur est survenue lors de la génération du PDF");
    } finally {
      // Reset button state
      if (button) {
        button.textContent = "📥 Télécharger en PDF";
        button.removeAttribute("disabled");
      }
    }
  };

  return (
    <main className="relative">
      {/* Export button - fixed position */}
      <button
        id="export-btn"
        onClick={exportToPDF}
        className="fixed top-8 right-8 z-50 bg-gold hover:bg-gold/90 text-navy font-semibold px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        📥 Télécharger en PDF
      </button>

      {/* Content to be exported */}
      <div ref={contentRef}>
        <CoverPage />
        <PresentationSection />
        <ValuesSection />
        <MissionVisionSection />
        <TeamSection />
        <ProductsServicesSection />
        <Footer />
      </div>
    </main>
  );
}
