
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { ResumeData } from '@/types/resume';

type PDFOptions = {
  fileName?: string;
  scale?: number;
};

export const generatePDF = async (resumeData: ResumeData, options: PDFOptions = {}) => {
  try {
    // Get the resume preview element
    const element = document.getElementById('resume-preview');
    if (!element) {
      throw new Error('Resume preview element not found');
    }

    // Temporarily prepare element for print capture
    const originalBackground = document.body.style.backgroundColor;
    document.body.style.backgroundColor = '#ffffff';
    const el = element as HTMLElement;
    el.classList.add('resume-print-mode');

    // Ensure web fonts have loaded for correct rendering
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    // Prepare element dimensions for A4 capture
    const originalWidth = el.style.width;
    const originalPadding = el.style.padding;
    el.style.width = '210mm';
    el.style.padding = '16mm';

    // Create canvas from the HTML element
    const canvas = await html2canvas(element, {
      scale: options.scale ?? 2,
      useCORS: true,
      backgroundColor: '#ffffff',
      windowWidth: document.documentElement.scrollWidth,
      windowHeight: document.documentElement.scrollHeight
    });

    // restore element styles
    el.style.width = originalWidth || '';
    el.style.padding = originalPadding || '';

    // restore body background and classes
    document.body.style.backgroundColor = originalBackground || '';
    el.classList.remove('resume-print-mode');

    const pdf = new jsPDF('p', 'mm', 'a4');

    // Convert canvas to pages by slicing vertically to A4 height
    const imgWidthMm = 210; // A4 width in mm
    const pageHeightMm = 297; // A4 height in mm

    const pxPerMm = canvas.width / imgWidthMm;
    const pageHeightPx = Math.floor(pageHeightMm * pxPerMm);

    let y = 0;
    while (y < canvas.height) {
      const canvasSlice = document.createElement('canvas');
      canvasSlice.width = canvas.width;
      const sliceHeight = Math.min(pageHeightPx, canvas.height - y);
      canvasSlice.height = sliceHeight;

      const ctx = canvasSlice.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvasSlice.width, canvasSlice.height);
        ctx.drawImage(canvas, 0, y, canvas.width, sliceHeight, 0, 0, canvas.width, sliceHeight);
      }

      const imgData = canvasSlice.toDataURL('image/png');
      const imgHeightMm = sliceHeight / pxPerMm;

      if (y > 0) pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidthMm, imgHeightMm);

      y += sliceHeight;
    }

    // Generate filename
    const fileName = options.fileName ?? (resumeData.personalInfo.fullName
      ? `${resumeData.personalInfo.fullName.replace(/\s+/g, '_')}_Resume.pdf`
      : 'Resume.pdf');

    // Download the PDF
    pdf.save(fileName);
  } catch (error) {
    console.error('Error generating PDF:', error);
    alert('Error generating PDF. Please try again.');
  }
};
