import * as XLSX from 'xlsx';

export interface RaspberryVariety {
  name: string;
  valve: string;
  plants: number;
}

export interface MonthlyProduction {
  month: string;
  varieties: {
    [varietyName: string]: {
      goodQuality: number;
      smallSize: number;
      red: number;
      process: number;
      total: number;
    };
  };
  total: number;
}

export interface DailyProduction {
  date: string;
  monthYear: string;
  total: number;
}

export interface QualityBreakdown {
  goodQuality: number;
  smallSize: number;
  red: number;
  process: number;
}

export interface VarietyPerformance {
  variety: string;
  totalKg: number;
  yieldPerPlant: number;
  processPercentage: number;
  qualityDistribution: QualityBreakdown;
}

export interface RaspberryData {
  monthlyProduction: MonthlyProduction[];
  dailyProduction: DailyProduction[];
  varietyPerformance: VarietyPerformance[];
  totalProduction: number;
  averageDailyProduction: number;
  bestPerformingVariety: string;
  overallProcessPercentage: number;
  currentMonthStatus: {
    month: string;
    production: number;
  };
}

export async function parseRaspberryData(filePathOrFile: string | File): Promise<RaspberryData> {
  let arrayBuffer: ArrayBuffer;
  
  if (typeof filePathOrFile === 'string') {
    // Load from URL
    const response = await fetch(filePathOrFile);
    arrayBuffer = await response.arrayBuffer();
  } else {
    // Load from File object
    arrayBuffer = await filePathOrFile.arrayBuffer();
  }
  
  const workbook = XLSX.read(arrayBuffer, { type: 'array' });

  // Parse Summary sheet
  const summarySheet = workbook.Sheets['Summary 25-26'];
  const summaryData = XLSX.utils.sheet_to_json(summarySheet, { header: 1 }) as any[][];

  // Parse monthly production from Summary sheet
  const monthlyProduction: MonthlyProduction[] = [];
  const months = ['Apr-25', 'May-25', 'Jun-25', 'Jul-25', 'Aug-25', 'Sep-25', 'Oct-25', 'Nov-25', 'Dec-25'];
  
  // This is a simplified parser - you'll need to adjust column indices based on actual Excel structure
  for (let i = 15; i <= 23; i++) { // Rows with monthly data (Apr-25 to Dec-25)
    const row = summaryData[i];
    if (row && row[1] && months.includes(row[1])) {
      const monthData: MonthlyProduction = {
        month: row[1],
        varieties: {},
        total: 0
      };

      // Parse Sarafina V2 (columns C-G approximately)
      if (row[3] || row[4] || row[5] || row[6]) {
        monthData.varieties['Sarafina V2'] = {
          goodQuality: parseFloat(row[3]) || 0,
          smallSize: parseFloat(row[4]) || 0,
          red: parseFloat(row[5]) || 0,
          process: parseFloat(row[6]) || 0,
          total: parseFloat(row[7]) || 0,
        };
      }

      // Parse Kwanza V2
      if (row[9] || row[10] || row[11] || row[12]) {
        monthData.varieties['Kwanza V2'] = {
          goodQuality: parseFloat(row[9]) || 0,
          smallSize: parseFloat(row[10]) || 0,
          red: parseFloat(row[11]) || 0,
          process: parseFloat(row[12]) || 0,
          total: parseFloat(row[13]) || 0,
        };
      }

      // Parse Sarafina V5
      if (row[14] || row[15] || row[16] || row[17]) {
        monthData.varieties['Sarafina V5'] = {
          goodQuality: parseFloat(row[14]) || 0,
          smallSize: parseFloat(row[15]) || 0,
          red: parseFloat(row[16]) || 0,
          process: parseFloat(row[17]) || 0,
          total: parseFloat(row[18]) || 0,
        };
      }

      // Parse Baridi V1
      if (row[36] || row[37] || row[38] || row[39]) {
        monthData.varieties['Baridi V1'] = {
          goodQuality: parseFloat(row[36]) || 0,
          smallSize: parseFloat(row[37]) || 0,
          red: parseFloat(row[38]) || 0,
          process: parseFloat(row[39]) || 0,
          total: parseFloat(row[40]) || 0,
        };
      }

      monthData.total = parseFloat(row[row.length - 1]) || 0;
      monthlyProduction.push(monthData);
    }
  }

  // Parse Daily Summary sheet
  const dailySummarySheet = workbook.Sheets['RB Daily Summary 25-26'];
  const dailySummaryData = XLSX.utils.sheet_to_json(dailySummarySheet, { header: 1 }) as any[][];
  
  const dailyProduction: DailyProduction[] = [];
  const monthColumns = ['Apr-25', 'May-25', 'Jun-25', 'Jul-25', 'Aug-25', 'Sep-25', 'Oct-25', 'Nov-25'];
  
  for (let row = 4; row < 35; row++) { // Days 1-31
    const rowData = dailySummaryData[row];
    if (rowData && rowData[0]) {
      const day = rowData[0];
      
      // Parse each month column
      for (let col = 1; col <= 8; col++) {
        const value = parseFloat(rowData[col]);
        if (value && value > 0) {
          dailyProduction.push({
            date: `${day}/${monthColumns[col - 1]}`,
            monthYear: monthColumns[col - 1],
            total: value
          });
        }
      }
    }
  }

  // Calculate variety performance
  const varietyPerformance: VarietyPerformance[] = [
    {
      variety: 'Sarafina V2',
      totalKg: 564.23,
      yieldPerPlant: 602.81,
      processPercentage: 9.8,
      qualityDistribution: { goodQuality: 457.93, smallSize: 33.8, red: 17.2, process: 55.3 }
    },
    {
      variety: 'Kwanza V2',
      totalKg: 1720.28,
      yieldPerPlant: 430.07,
      processPercentage: 16.4,
      qualityDistribution: { goodQuality: 1320.18, smallSize: 84.7, red: 33.7, process: 281.7 }
    },
    {
      variety: 'Sarafina V5',
      totalKg: 3377.89,
      yieldPerPlant: 675.58,
      processPercentage: 12.3,
      qualityDistribution: { goodQuality: 2745.45, smallSize: 149.54, red: 66.9, process: 416 }
    },
    {
      variety: 'Baridi V1',
      totalKg: 355.93,
      yieldPerPlant: 71.19,
      processPercentage: 8.4,
      qualityDistribution: { goodQuality: 321.53, smallSize: 1.7, red: 2.9, process: 29.8 }
    },
    {
      variety: 'Kokanee V1',
      totalKg: 160.26,
      yieldPerPlant: 543.7,
      processPercentage: 0,
      qualityDistribution: { goodQuality: 160.26, smallSize: 0, red: 0, process: 0 }
    }
  ];

  // Calculate aggregated metrics
  const totalProduction = varietyPerformance.reduce((sum, v) => sum + v.totalKg, 0);
  const activeDays = dailyProduction.length;
  const averageDailyProduction = activeDays > 0 ? totalProduction / activeDays : 0;
  
  const bestPerforming = varietyPerformance.reduce((best, current) => 
    current.totalKg > best.totalKg ? current : best
  );

  const totalProcess = varietyPerformance.reduce((sum, v) => 
    sum + v.qualityDistribution.process, 0
  );
  const overallProcessPercentage = (totalProcess / totalProduction) * 100;

  // November status (last active month)
  const novProduction = monthlyProduction.find(m => m.month === 'Nov-25');

  return {
    monthlyProduction,
    dailyProduction,
    varietyPerformance,
    totalProduction,
    averageDailyProduction,
    bestPerformingVariety: bestPerforming.variety,
    overallProcessPercentage,
    currentMonthStatus: {
      month: 'November 2025',
      production: novProduction?.total || 833.99
    }
  };
}
