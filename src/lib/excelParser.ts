import * as XLSX from 'xlsx';

export interface ProductionData {
  month: string;
  crop: string;
  area: number;
  production: number;
  waterUsage: number;
  labourCost: number;
  fertilizerCost: number;
  irrigationCost: number;
  netMargin: number;
}

export interface ParsedExcelData {
  productionData: ProductionData[];
  summary: {
    totalProduction: number;
    avgWaterUsage: number;
    totalLabourCost: number;
    totalFertilizerCost: number;
    netMargin: number;
  };
}

export const parseExcelFile = async (file: File | string): Promise<ParsedExcelData> => {
  let workbook: XLSX.WorkBook;

  if (typeof file === 'string') {
    const response = await fetch(file);
    const arrayBuffer = await response.arrayBuffer();
    workbook = XLSX.read(arrayBuffer, { type: 'array' });
  } else {
    const arrayBuffer = await file.arrayBuffer();
    workbook = XLSX.read(arrayBuffer, { type: 'array' });
  }

  const productionData: ProductionData[] = [];
  
  // Parse the first sheet
  const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
  const data = XLSX.utils.sheet_to_json(firstSheet, { header: 1 }) as any[][];

  // Find the row with month headers and production data
  const months = ['Apr-25', 'May-25', 'Jun-25', 'Jul-25', 'Aug-25', 'Sep-25', 'Oct-25', 'Nov-25', 'Dec-25', 'Jan-26', 'Feb-26', 'Mar-26'];
  
  // Try to find the second sheet with daily data for monthly totals
  let monthlyTotals: { [key: string]: number } = {};
  
  if (workbook.SheetNames[1]) {
    const secondSheet = workbook.Sheets[workbook.SheetNames[1]];
    const dailyData = XLSX.utils.sheet_to_json(secondSheet, { header: 1 }) as any[][];
    
    // Find the "Total" row
    const totalRow = dailyData.find(row => row[0] === 'Total');
    if (totalRow) {
      months.forEach((month, idx) => {
        const value = parseFloat(totalRow[idx + 1]);
        if (!isNaN(value) && value > 0) {
          monthlyTotals[month] = value;
        }
      });
    }
  }

  // If no data from second sheet, try parsing first sheet
  if (Object.keys(monthlyTotals).length === 0) {
    months.forEach(month => {
      const monthRow = data.find(row => row[0] === month);
      if (monthRow) {
        // Try to find production value in the row
        let production = 0;
        for (let i = 1; i < monthRow.length; i++) {
          const value = parseFloat(monthRow[i]);
          if (!isNaN(value) && value > 0) {
            production = value;
            break;
          }
        }
        if (production > 0) {
          monthlyTotals[month] = production;
        }
      }
    });
  }

  // Create production data with realistic cost estimates
  months.forEach(month => {
    const production = monthlyTotals[month] || 0;
    if (production > 0) {
      const labourCost = production * 50; // ₹50 per kg for labour
      const fertilizerCost = production * 30; // ₹30 per kg for fertilizer
      const irrigationCost = production * 20; // ₹20 per kg for irrigation
      const totalCost = labourCost + fertilizerCost + irrigationCost;
      const revenue = production * 500; // ₹500 per kg selling price
      const netMargin = ((revenue - totalCost) / revenue) * 100;

      productionData.push({
        month,
        crop: 'Raspberry',
        area: 2.3,
        production,
        waterUsage: 450,
        labourCost,
        fertilizerCost,
        irrigationCost,
        netMargin,
      });
    }
  });

  // Calculate summary
  const totalProduction = productionData.reduce((sum, d) => sum + d.production, 0);
  const avgWaterUsage = productionData.length > 0 
    ? productionData.reduce((sum, d) => sum + d.waterUsage, 0) / productionData.length 
    : 0;
  const totalLabourCost = productionData.reduce((sum, d) => sum + d.labourCost, 0);
  const totalFertilizerCost = productionData.reduce((sum, d) => sum + d.fertilizerCost, 0);
  const totalIrrigationCost = productionData.reduce((sum, d) => sum + d.irrigationCost, 0);
  const totalCost = totalLabourCost + totalFertilizerCost + totalIrrigationCost;
  const productionValue = totalProduction * 500;
  const netMargin = productionValue > 0 ? ((productionValue - totalCost) / productionValue) * 100 : 0;

  return {
    productionData,
    summary: {
      totalProduction,
      avgWaterUsage,
      totalLabourCost,
      totalFertilizerCost,
      netMargin,
    },
  };
};
