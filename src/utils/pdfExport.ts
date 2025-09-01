import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Plant, GrowEvent, Tent } from '../types';

export interface PDFExportOptions {
  plants: Plant[];
  events: GrowEvent[];
  tents: Tent[];
  includeHarvested?: boolean;
}

// Helper function to load image and convert to base64
const loadImageAsBase64 = async (url: string): Promise<string> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      canvas.width = img.width;
      canvas.height = img.height;
      
      ctx?.drawImage(img, 0, 0);
      
      try {
        const dataURL = canvas.toDataURL('image/jpeg', 0.8);
        resolve(dataURL);
      } catch (error) {
        reject(error);
      }
    };
    
    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = url;
  });
};

export const exportPlantsToPDF = async (options: PDFExportOptions) => {
  const { plants, events, tents, includeHarvested = true } = options;
  
  // Filter plants based on includeHarvested option
  const plantsToExport = includeHarvested 
    ? plants 
    : plants.filter(plant => plant.stage !== 'harvested');

  if (plantsToExport.length === 0) {
    throw new Error('No plants to export');
  }

  const pdf = new jsPDF('p', 'mm', 'a4');
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 20;
  let yPosition = margin;

  // Helper function to add a new page if needed
  const checkPageBreak = (requiredHeight: number) => {
    if (yPosition + requiredHeight > pageHeight - margin) {
      pdf.addPage();
      yPosition = margin;
    }
  };

  // Helper function to wrap text
  const addWrappedText = (text: string, x: number, y: number, maxWidth: number, fontSize: number = 10) => {
    pdf.setFontSize(fontSize);
    const lines = pdf.splitTextToSize(text, maxWidth);
    pdf.text(lines, x, y);
    return lines.length * (fontSize * 0.35); // Return height used
  };

  // Helper function to add image to PDF
  const addImageToPDF = async (imageUrl: string, x: number, y: number, width: number, height: number) => {
    try {
      const base64Image = await loadImageAsBase64(imageUrl);
      pdf.addImage(base64Image, 'JPEG', x, y, width, height);
      return true;
    } catch (error) {
      console.warn('Failed to load image:', imageUrl, error);
      // Draw placeholder rectangle
      pdf.setDrawColor(100, 100, 100);
      pdf.setFillColor(50, 50, 50);
      pdf.rect(x, y, width, height, 'FD');
      
      // Add "Image not available" text
      pdf.setFontSize(8);
      pdf.setTextColor(150, 150, 150);
      pdf.text('Image not available', x + width/2, y + height/2, { align: 'center' });
      pdf.setTextColor(0, 0, 0); // Reset text color
      return false;
    }
  };

  // Title Page
  pdf.setFontSize(24);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Inside My Tent', pageWidth / 2, yPosition + 20, { align: 'center' });
  
  pdf.setFontSize(16);
  pdf.setFont('helvetica', 'normal');
  pdf.text('Cannabis Cultivation Report', pageWidth / 2, yPosition + 35, { align: 'center' });
  
  pdf.setFontSize(12);
  pdf.text(`Generated on ${new Date().toLocaleDateString()}`, pageWidth / 2, yPosition + 50, { align: 'center' });
  
  yPosition += 80;

  // Summary Statistics
  checkPageBreak(60);
  pdf.setFontSize(16);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Summary Statistics', margin, yPosition);
  yPosition += 15;

  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'normal');
  
  const stats = [
    `Total Plants: ${plantsToExport.length}`,
    `Active Plants: ${plantsToExport.filter(p => p.stage !== 'harvested').length}`,
    `Harvested Plants: ${plantsToExport.filter(p => p.stage === 'harvested').length}`,
    `Flowering Plants: ${plantsToExport.filter(p => p.stage === 'flowering').length}`,
    `Vegetative Plants: ${plantsToExport.filter(p => p.stage === 'vegetative').length}`,
    `Unique Strains: ${new Set(plantsToExport.map(p => p.strain)).size}`,
    `Total Events: ${events.length}`,
    `Average Height: ${Math.round(plantsToExport.reduce((sum, p) => sum + p.height, 0) / plantsToExport.length)} cm`
  ];

  stats.forEach((stat, index) => {
    if (index % 2 === 0) {
      pdf.text(stat, margin, yPosition);
    } else {
      pdf.text(stat, pageWidth / 2, yPosition);
      yPosition += 8;
    }
  });

  if (stats.length % 2 !== 0) yPosition += 8;
  yPosition += 10;

  // Plant Details
  for (const plant of plantsToExport) {
    checkPageBreak(120);
    
    // Plant Header
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.text(`${plant.name} (${plant.strain})`, margin, yPosition);
    yPosition += 10;

    // Plant Photo
    if (plant.photos.length > 0) {
      checkPageBreak(80);
      const imageWidth = 60;
      const imageHeight = 60;
      const imageX = pageWidth - margin - imageWidth;
      const imageY = yPosition;
      
      await addImageToPDF(plant.photos[0], imageX, imageY, imageWidth, imageHeight);
      
      // Add photo caption
      pdf.setFontSize(8);
      pdf.setTextColor(100, 100, 100);
      pdf.text('Latest Photo', imageX + imageWidth/2, imageY + imageHeight + 5, { align: 'center' });
      pdf.setTextColor(0, 0, 0); // Reset text color
    }

    // Plant Basic Info
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    
    const basicInfo = [
      `Stage: ${plant.stage}`,
      `Health: ${plant.health}`,
      `Height: ${plant.height} cm`,
      `Days in Stage: ${plant.daysInStage}`,
      `Planted: ${new Date(plant.plantedDate).toLocaleDateString()}`,
      `Tent: ${tents.find(t => t.id === plant.tentId)?.name || 'Unknown'}`,
      `Last Watered: ${plant.lastWatered ? new Date(plant.lastWatered).toLocaleDateString() : 'Never'}`,
      `Last Fed: ${plant.lastFed ? new Date(plant.lastFed).toLocaleDateString() : 'Never'}`
    ];

    // Add yield statistics if there are harvested plants with yield data
    const harvestedWithYield = plantsToExport.filter(p => p.stage === 'harvested' && p.finalYield && p.finalYield > 0);
    if (harvestedWithYield.length > 0) {
      const totalYield = harvestedWithYield.reduce((sum, p) => {
        const yieldInGrams = p.yieldUnit === 'ounces' ? (p.finalYield || 0) * 28.35 : (p.finalYield || 0);
        return sum + yieldInGrams;
      }, 0);
      const avgYield = totalYield / harvestedWithYield.length;
      
      stats.push(`Total Yield: ${Math.round(totalYield)}g`);
      stats.push(`Average Yield: ${Math.round(avgYield)}g per plant`);
    }

    const infoWidth = plant.photos.length > 0 ? pageWidth - 2 * margin - 70 : pageWidth - 2 * margin;

    basicInfo.forEach((info, index) => {
      if (index % 2 === 0) {
        pdf.text(info, margin, yPosition);
      } else {
        pdf.text(info, margin + infoWidth / 2, yPosition);
        yPosition += 6;
      }
    });

    if (basicInfo.length % 2 !== 0) yPosition += 6;
    
    // Ensure we're past the image
    if (plant.photos.length > 0) {
      yPosition = Math.max(yPosition, yPosition + 65);
    }
    yPosition += 5;

    // Expected Harvest Date
    if (plant.expectedHarvestDate) {
      pdf.text(`Expected Harvest: ${new Date(plant.expectedHarvestDate).toLocaleDateString()}`, margin, yPosition);
      yPosition += 8;
    }

    // Actual harvest date and yield for harvested plants
    if (plant.stage === 'harvested') {
      if (plant.harvestDate) {
        pdf.text(`Actual Harvest: ${new Date(plant.harvestDate).toLocaleDateString()}`, margin, yPosition);
        yPosition += 8;
      }
      
      if (plant.finalYield && plant.finalYield > 0) {
        pdf.setFont('helvetica', 'bold');
        pdf.text(`Final Yield: ${plant.finalYield} ${plant.yieldUnit || 'grams'}`, margin, yPosition);
        pdf.setFont('helvetica', 'normal');
        yPosition += 8;
      }
    }

    // Notes
    if (plant.notes) {
      checkPageBreak(30);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Notes:', margin, yPosition);
      yPosition += 6;
      
      pdf.setFont('helvetica', 'normal');
      const notesHeight = addWrappedText(plant.notes, margin, yPosition, pageWidth - 2 * margin);
      yPosition += notesHeight + 5;
    }

    // Additional Photos
    if (plant.photos.length > 1) {
      checkPageBreak(80);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Additional Photos:', margin, yPosition);
      yPosition += 8;
      
      const photosPerRow = 3;
      const photoWidth = 40;
      const photoHeight = 40;
      const photoSpacing = 5;
      
      for (let i = 1; i < Math.min(plant.photos.length, 7); i++) { // Skip first photo, limit to 6 additional
        const row = Math.floor((i - 1) / photosPerRow);
        const col = (i - 1) % photosPerRow;
        
        const photoX = margin + col * (photoWidth + photoSpacing);
        const photoY = yPosition + row * (photoHeight + photoSpacing);
        
        // Check if we need a new page for this row
        if (col === 0) {
          checkPageBreak(photoHeight + photoSpacing);
        }
        
        await addImageToPDF(plant.photos[i], photoX, photoY, photoWidth, photoHeight);
      }
      
      const totalRows = Math.ceil((Math.min(plant.photos.length - 1, 6)) / photosPerRow);
      yPosition += totalRows * (photoHeight + photoSpacing) + 10;
    }

    // Plant Events
    const plantEvents = events.filter(event => event.plantId === plant.id);
    if (plantEvents.length > 0) {
      checkPageBreak(40);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Growth Events:', margin, yPosition);
      yPosition += 8;

      pdf.setFont('helvetica', 'normal');
      plantEvents
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 10) // Limit to last 10 events
        .forEach((event) => {
          checkPageBreak(15);
          const eventDate = new Date(event.date).toLocaleDateString();
          pdf.text(`• ${eventDate} - ${event.type}: ${event.description}`, margin + 5, yPosition);
          yPosition += 6;
        });
    }

    yPosition += 15; // Space between plants
  }

  // Strain Summary
  checkPageBreak(60);
  pdf.setFontSize(16);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Strain Summary', margin, yPosition);
  yPosition += 15;

  const strainStats = new Map<string, {
    count: number;
    stages: Record<string, number>;
    avgHeight: number;
    health: Record<string, number>;
  }>();

  plantsToExport.forEach(plant => {
    if (!strainStats.has(plant.strain)) {
      strainStats.set(plant.strain, {
        count: 0,
        stages: {},
        avgHeight: 0,
        health: {}
      });
    }
    
    const stats = strainStats.get(plant.strain)!;
    stats.count++;
    stats.stages[plant.stage] = (stats.stages[plant.stage] || 0) + 1;
    stats.health[plant.health] = (stats.health[plant.health] || 0) + 1;
    stats.avgHeight = (stats.avgHeight * (stats.count - 1) + plant.height) / stats.count;
  });

  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'normal');

  Array.from(strainStats.entries()).forEach(([strain, stats]) => {
    checkPageBreak(25);
    
    pdf.setFont('helvetica', 'bold');
    pdf.text(`${strain} (${stats.count} plants)`, margin, yPosition);
    yPosition += 8;
    
    pdf.setFont('helvetica', 'normal');
    pdf.text(`Average Height: ${Math.round(stats.avgHeight)} cm`, margin + 5, yPosition);
    yPosition += 6;
    
    const stageText = Object.entries(stats.stages)
      .map(([stage, count]) => `${stage}: ${count}`)
      .join(', ');
    pdf.text(`Stages: ${stageText}`, margin + 5, yPosition);
    yPosition += 6;
    
    const healthText = Object.entries(stats.health)
      .map(([health, count]) => `${health}: ${count}`)
      .join(', ');
    pdf.text(`Health: ${healthText}`, margin + 5, yPosition);
    yPosition += 10;
  });

  // Footer
  const totalPages = pdf.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    pdf.setPage(i);
    pdf.setFontSize(8);
    pdf.setFont('helvetica', 'normal');
    pdf.text(
      `Page ${i} of ${totalPages} - Generated by Inside My Tent`,
      pageWidth / 2,
      pageHeight - 10,
      { align: 'center' }
    );
  }

  // Save the PDF
  const fileName = `inside-my-tent-report-${new Date().toISOString().split('T')[0]}.pdf`;
  pdf.save(fileName);
};
