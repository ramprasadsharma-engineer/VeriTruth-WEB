import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface AnalysisResult {
  type: 'text' | 'url' | 'image';
  content: string;
  score: number;
  confidence: number;
  issues: string[];
  techniques: string[];
  patterns?: string[];
  sources_checked?: string[];
  explanation?: string;
  language?: string;
  cultural_context?: string;
}

export const exportAnalysisToPDF = async (result: AnalysisResult, elementId?: string) => {
  try {
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 20;
    const contentWidth = pageWidth - (margin * 2);
    
    // Add title
    pdf.setFontSize(20);
    pdf.setFont('helvetica', 'bold');
    pdf.text('VeriTruth - Analysis Report', margin, 30);
    
    // Add timestamp
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    const timestamp = new Date().toLocaleString();
    pdf.text(`Generated on: ${timestamp}`, margin, 40);
    
    let yPosition = 55;
    
    // Content section
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Analyzed Content', margin, yPosition);
    yPosition += 10;
    
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    pdf.text(`Content Type: ${result.type.toUpperCase()}`, margin, yPosition);
    yPosition += 8;
    
    // Content preview (truncated if too long)
    const contentPreview = result.content.length > 200 
      ? result.content.substring(0, 200) + '...' 
      : result.content;
    
    const contentLines = pdf.splitTextToSize(contentPreview, contentWidth);
    pdf.text(contentLines, margin, yPosition);
    yPosition += contentLines.length * 5 + 10;
    
    // Analysis Results section
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Analysis Results', margin, yPosition);
    yPosition += 10;
    
    // Score and confidence
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    pdf.text(`Misinformation Score: ${result.score}/100`, margin, yPosition);
    yPosition += 6;
    pdf.text(`Confidence Level: ${result.confidence}%`, margin, yPosition);
    yPosition += 10;
    
    // Risk assessment based on score
    let riskLevel = 'Low';
    let riskColor: [number, number, number] = [46, 125, 50]; // Green
    if (result.score >= 70) {
      riskLevel = 'High';
      riskColor = [211, 47, 47]; // Red
    } else if (result.score >= 40) {
      riskLevel = 'Medium';
      riskColor = [255, 152, 0]; // Orange
    }
    
    pdf.setTextColor(...riskColor);
    pdf.setFont('helvetica', 'bold');
    pdf.text(`Risk Level: ${riskLevel}`, margin, yPosition);
    pdf.setTextColor(0, 0, 0); // Reset to black
    yPosition += 15;
    
    // Issues found
    if (result.issues.length > 0) {
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Issues Detected:', margin, yPosition);
      yPosition += 8;
      
      pdf.setFontSize(9);
      pdf.setFont('helvetica', 'normal');
      result.issues.forEach((issue, index) => {
        const issueText = `• ${issue}`;
        const issueLines = pdf.splitTextToSize(issueText, contentWidth - 5);
        pdf.text(issueLines, margin + 5, yPosition);
        yPosition += issueLines.length * 4;
      });
      yPosition += 5;
    }
    
    // Manipulation techniques
    if (result.techniques.length > 0) {
      // Check if we need a new page
      if (yPosition > pageHeight - 60) {
        pdf.addPage();
        yPosition = 30;
      }
      
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Manipulation Techniques:', margin, yPosition);
      yPosition += 8;
      
      pdf.setFontSize(9);
      pdf.setFont('helvetica', 'normal');
      result.techniques.forEach((technique, index) => {
        const techniqueText = `• ${technique}`;
        const techniqueLines = pdf.splitTextToSize(techniqueText, contentWidth - 5);
        pdf.text(techniqueLines, margin + 5, yPosition);
        yPosition += techniqueLines.length * 4;
      });
      yPosition += 5;
    }
    
    // Patterns (if available)
    if (result.patterns && result.patterns.length > 0) {
      if (yPosition > pageHeight - 40) {
        pdf.addPage();
        yPosition = 30;
      }
      
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Detected Patterns:', margin, yPosition);
      yPosition += 8;
      
      pdf.setFontSize(9);
      pdf.setFont('helvetica', 'normal');
      result.patterns.forEach((pattern, index) => {
        const patternText = `• ${pattern}`;
        const patternLines = pdf.splitTextToSize(patternText, contentWidth - 5);
        pdf.text(patternLines, margin + 5, yPosition);
        yPosition += patternLines.length * 4;
      });
      yPosition += 5;
    }
    
    // Explanation (if available)
    if (result.explanation) {
      if (yPosition > pageHeight - 60) {
        pdf.addPage();
        yPosition = 30;
      }
      
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Detailed Explanation:', margin, yPosition);
      yPosition += 8;
      
      pdf.setFontSize(9);
      pdf.setFont('helvetica', 'normal');
      const explanationLines = pdf.splitTextToSize(result.explanation, contentWidth);
      pdf.text(explanationLines, margin, yPosition);
      yPosition += explanationLines.length * 4 + 10;
    }
    
    // Sources checked (if available)
    if (result.sources_checked && result.sources_checked.length > 0) {
      if (yPosition > pageHeight - 40) {
        pdf.addPage();
        yPosition = 30;
      }
      
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Sources Verified:', margin, yPosition);
      yPosition += 8;
      
      pdf.setFontSize(9);
      pdf.setFont('helvetica', 'normal');
      result.sources_checked.forEach((source, index) => {
        const sourceText = `• ${source}`;
        const sourceLines = pdf.splitTextToSize(sourceText, contentWidth - 5);
        pdf.text(sourceLines, margin + 5, yPosition);
        yPosition += sourceLines.length * 4;
      });
    }
    
    // Add footer
    const totalPages = pdf.internal.pages.length - 1;
    for (let i = 1; i <= totalPages; i++) {
      pdf.setPage(i);
      pdf.setFontSize(8);
      pdf.setTextColor(128, 128, 128);
      pdf.text(
        'Generated by VeriTruth - Misinformation Detection Platform',
        margin,
        pageHeight - 10
      );
      pdf.text(
        `Page ${i} of ${totalPages}`,
        pageWidth - margin - 20,
        pageHeight - 10
      );
    }
    
    // Generate filename with timestamp
    const filename = `veritruth-analysis-${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.pdf`;
    
    // Save the PDF
    pdf.save(filename);
    
    return { success: true, filename };
  } catch (error) {
    console.error('Error generating PDF:', error);
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
};

export const exportElementToPDF = async (elementId: string, filename?: string) => {
  try {
    const element = document.getElementById(elementId);
    if (!element) {
      throw new Error('Element not found');
    }
    
    // Capture the element as canvas
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff'
    });
    
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = pageWidth - 20; // 10mm margin on each side
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    
    let heightLeft = imgHeight;
    let position = 10; // 10mm from top
    
    // Add the image to PDF
    pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
    heightLeft -= pageHeight - 20;
    
    // Add new pages if content is longer than one page
    while (heightLeft >= 0) {
      position = heightLeft - imgHeight + 10;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
      heightLeft -= pageHeight - 20;
    }
    
    const pdfFilename = filename || `veritruth-export-${Date.now()}.pdf`;
    pdf.save(pdfFilename);
    
    return { success: true, filename: pdfFilename };
  } catch (error) {
    console.error('Error exporting element to PDF:', error);
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
};
