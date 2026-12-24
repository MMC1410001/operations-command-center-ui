import * as XLSX from 'xlsx';
import { raspberryQueries } from './raspberryQueries';
import { RaspberryDailyProduction, RaspberryVariety } from './supabase';

interface ExcelRecord {
  date: string;
  variety: string;
  goodQuality: number;
  smallSize: number;
  red: number;
  process: number;
  total: number;
}

const parseExcelDate = (dateStr: string): string => {
  const monthMap: Record<string, string> = {
    'Apr': '04', 'May': '05', 'Jun': '06', 'Jul': '07', 'Aug': '08',
    'Sep': '09', 'Oct': '10', 'Nov': '11', 'Dec': '12'
  };

  const parts = dateStr.split('/');
  if (parts.length === 2) {
    const day = parts[0].padStart(2, '0');
    const monthPart = parts[1];
    const monthMatch = monthPart.match(/([A-Za-z]+)/);
    const yearMatch = monthPart.match(/(\d+)$/);

    if (monthMatch && yearMatch) {
      const month = monthMap[monthMatch[1]] || '01';
      const year = '20' + yearMatch[1];
      return `${year}-${month}-${day}`;
    }
  }

  return new Date().toISOString().split('T')[0];
};

const generateSummarySheet = (dailyProduction: any[], varieties: RaspberryVariety[]): any[] => {
  const summary: any[] = [];

  const months = ['Apr-25', 'May-25', 'Jun-25', 'Jul-25', 'Aug-25', 'Sep-25', 'Oct-25', 'Nov-25', 'Dec-25'];

  for (const month of months) {
    const monthData: any = { Month: month };

    for (const variety of varieties) {
      const records = (dailyProduction || []).filter((p: any) =>
        p.date?.includes(month) && p.variety_id === variety.id
      );

      const total = records.reduce((sum: number, p: any) => sum + (p.total_kg || 0), 0);
      const goodQuality = records.reduce((sum: number, p: any) => sum + (p.good_quality_kg || 0), 0);
      const smallSize = records.reduce((sum: number, p: any) => sum + (p.small_size_kg || 0), 0);
      const red = records.reduce((sum: number, p: any) => sum + (p.red_kg || 0), 0);
      const process = records.reduce((sum: number, p: any) => sum + (p.process_kg || 0), 0);

      monthData[`${variety.name}_Good`] = goodQuality;
      monthData[`${variety.name}_Small`] = smallSize;
      monthData[`${variety.name}_Red`] = red;
      monthData[`${variety.name}_Process`] = process;
      monthData[`${variety.name}_Total`] = total;
    }

    summary.push(monthData);
  }

  return summary;
};

const generateDailySheet = (dailyProduction: any[]): any[] => {
  const daily: any[] = [];
  const months = ['Apr-25', 'May-25', 'Jun-25', 'Jul-25', 'Aug-25', 'Sep-25', 'Oct-25', 'Nov-25', 'Dec-25'];

  const days = new Set<string>();
  (dailyProduction || []).forEach((p: any) => {
    const day = p.date?.split('-')[2];
    if (day) days.add(day);
  });

  const sortedDays = Array.from(days).sort((a, b) => parseInt(a) - parseInt(b));

  for (const day of sortedDays) {
    const dayData: any = { Day: day };

    for (const month of months) {
      const total = (dailyProduction || [])
        .filter((p: any) => p.date === `2025-${months.indexOf(month) + 4}-${day}` || p.date?.includes(`/${month}`))
        .reduce((sum: number, p: any) => sum + (p.total_kg || 0), 0);

      dayData[month] = total || '';
    }

    daily.push(dayData);
  }

  return daily;
};

export const excelSync = {
  async importFromExcel(file: File): Promise<{
    imported: number;
    conflicts: number;
    errors: ExcelRecord[];
    syncLogId: string;
  }> {
    const syncLog = await raspberryQueries.createSyncLog({
      sync_type: 'import',
      status: 'pending',
      records_count: 0,
      conflict_count: 0,
      error_message: null,
      file_hash: null,
    });

    try {
      const arrayBuffer = await file.arrayBuffer();
      const workbook = XLSX.read(arrayBuffer, { type: 'array' });

      const summarySheet = workbook.Sheets['Summary 25-26'];
      const dailySummarySheet = workbook.Sheets['RB Daily Summary 25-26'];

      if (!summarySheet && !dailySummarySheet) {
        throw new Error('Required sheets not found in Excel file');
      }

      const varieties = await raspberryQueries.getAllVarieties();
      const varietyMap = new Map(varieties.map(v => [v.name.toLowerCase(), v]));

      const records: ExcelRecord[] = [];
      let conflicts = 0;
      const errors: ExcelRecord[] = [];

      // Parse daily summary sheet for daily records
      if (dailySummarySheet) {
        const data = XLSX.utils.sheet_to_json(dailySummarySheet, { header: 1 }) as any[][];
        const months = ['Apr-25', 'May-25', 'Jun-25', 'Jul-25', 'Aug-25', 'Sep-25', 'Oct-25', 'Nov-25', 'Dec-25'];

        for (let row = 4; row < 35; row++) {
          const rowData = data[row];
          if (rowData && rowData[0]) {
            const day = rowData[0];

            for (let col = 1; col <= 8; col++) {
              const value = parseFloat(rowData[col]);
              if (value && value > 0) {
                const date = `${day}/${months[col - 1]}`;
                records.push({
                  date,
                  variety: 'All',
                  goodQuality: 0,
                  smallSize: 0,
                  red: 0,
                  process: 0,
                  total: value,
                });
              }
            }
          }
        }
      }

      // Parse summary sheet for variety breakdown
      if (summarySheet) {
        const summaryData = XLSX.utils.sheet_to_json(summarySheet, { header: 1 }) as any[][];
        const months = ['Apr-25', 'May-25', 'Jun-25', 'Jul-25', 'Aug-25', 'Sep-25', 'Oct-25', 'Nov-25', 'Dec-25'];

        const varietyConfigs = [
          { name: 'Sarafina V2', columns: { good: 3, small: 4, red: 5, process: 6, total: 7 } },
          { name: 'Kwanza V2', columns: { good: 9, small: 10, red: 11, process: 12, total: 13 } },
          { name: 'Sarafina V5', columns: { good: 14, small: 15, red: 16, process: 17, total: 18 } },
          { name: 'Baridi V1', columns: { good: 36, small: 37, red: 38, process: 39, total: 40 } },
        ];

        for (let i = 15; i <= 23; i++) {
          const row = summaryData[i];
          if (row && row[1] && months.includes(row[1])) {
            for (const varietyConfig of varietyConfigs) {
              const cols = varietyConfig.columns;
              records.push({
                date: row[1],
                variety: varietyConfig.name,
                goodQuality: parseFloat(row[cols.good]) || 0,
                smallSize: parseFloat(row[cols.small]) || 0,
                red: parseFloat(row[cols.red]) || 0,
                process: parseFloat(row[cols.process]) || 0,
                total: parseFloat(row[cols.total]) || 0,
              });
            }
          }
        }
      }

      // Insert or update records (Excel data takes priority)
      let importedCount = 0;

      for (const record of records) {
        try {
          if (record.variety === 'All') {
            continue; // Skip aggregate records
          }

          const variety = varietyMap.get(record.variety.toLowerCase());
          if (!variety) {
            errors.push(record);
            continue;
          }

          // Parse date format
          const dateStr = parseExcelDate(record.date);

          const productionRecord: Omit<RaspberryDailyProduction, 'id' | 'created_at' | 'updated_at'> = {
            date: dateStr,
            variety_id: variety.id,
            good_quality_kg: record.goodQuality,
            small_size_kg: record.smallSize,
            red_kg: record.red,
            process_kg: record.process,
            total_kg: record.total,
            synced_at: new Date().toISOString(),
          };

          await raspberryQueries.upsertDailyProduction(productionRecord);
          importedCount++;
        } catch (error) {
          errors.push(record);
        }
      }

      conflicts = records.length - importedCount - errors.length;

      // Update sync log
      await raspberryQueries.updateSyncLog(syncLog.id, {
        status: errors.length === 0 ? 'success' : 'conflict',
        records_count: importedCount,
        conflict_count: conflicts,
        error_message: errors.length > 0 ? `${errors.length} records failed to import` : null,
      });

      return {
        imported: importedCount,
        conflicts,
        errors,
        syncLogId: syncLog.id,
      };
    } catch (error) {
      await raspberryQueries.updateSyncLog(syncLog.id, {
        status: 'error',
        error_message: error instanceof Error ? error.message : 'Unknown error',
      });

      throw error;
    }
  },

  async exportToExcel(): Promise<Blob> {
    const varieties = await raspberryQueries.getAllVarieties();
    const dailyProduction = await raspberryQueries.getDailyProduction();

    // Create workbook
    const wb = XLSX.utils.book_new();

    // Summary sheet
    const summaryData = generateSummarySheet(dailyProduction as any[], varieties);
    const summarySheet = XLSX.utils.json_to_sheet(summaryData);
    XLSX.utils.book_append_sheet(wb, summarySheet, 'Summary 25-26');

    // Daily summary sheet
    const dailyData = generateDailySheet(dailyProduction as any[]);
    const dailySheet = XLSX.utils.json_to_sheet(dailyData);
    XLSX.utils.book_append_sheet(wb, dailySheet, 'RB Daily Summary 25-26');

    // Write to blob
    const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    return new Blob([wbout], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  },
};
