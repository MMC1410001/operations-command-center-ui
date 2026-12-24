import { supabase, RaspberryVariety, RaspberryDailyProduction, RaspberryMonthlySummary, ExcelSyncLog } from './supabase';

export const raspberryQueries = {
  // Variety operations
  async getAllVarieties() {
    const { data, error } = await supabase
      .from('raspberry_varieties')
      .select('*')
      .order('name');

    if (error) throw error;
    return data as RaspberryVariety[];
  },

  async createVariety(variety: Omit<RaspberryVariety, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('raspberry_varieties')
      .insert([variety])
      .select()
      .single();

    if (error) throw error;
    return data as RaspberryVariety;
  },

  async updateVariety(id: string, updates: Partial<RaspberryVariety>) {
    const { data, error } = await supabase
      .from('raspberry_varieties')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data as RaspberryVariety;
  },

  // Daily production operations
  async getDailyProduction(startDate?: string, endDate?: string) {
    let query = supabase
      .from('raspberry_daily_production')
      .select('*, raspberry_varieties(name)');

    if (startDate && endDate) {
      query = query.gte('date', startDate).lte('date', endDate);
    }

    const { data, error } = await query.order('date', { ascending: false });

    if (error) throw error;
    return data;
  },

  async getDailyProductionByVariety(varietyId: string, startDate?: string, endDate?: string) {
    let query = supabase
      .from('raspberry_daily_production')
      .select('*')
      .eq('variety_id', varietyId);

    if (startDate && endDate) {
      query = query.gte('date', startDate).lte('date', endDate);
    }

    const { data, error } = await query.order('date', { ascending: false });

    if (error) throw error;
    return data as RaspberryDailyProduction[];
  },

  async insertDailyProduction(production: Omit<RaspberryDailyProduction, 'id' | 'created_at' | 'updated_at' | 'synced_at'>) {
    const { data, error } = await supabase
      .from('raspberry_daily_production')
      .insert([production])
      .select()
      .single();

    if (error) throw error;
    return data as RaspberryDailyProduction;
  },

  async upsertDailyProduction(production: Omit<RaspberryDailyProduction, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('raspberry_daily_production')
      .upsert([production], { onConflict: 'date,variety_id' })
      .select()
      .single();

    if (error) throw error;
    return data as RaspberryDailyProduction;
  },

  async updateDailyProduction(id: string, updates: Partial<RaspberryDailyProduction>) {
    const { data, error } = await supabase
      .from('raspberry_daily_production')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data as RaspberryDailyProduction;
  },

  async deleteDailyProduction(id: string) {
    const { error } = await supabase
      .from('raspberry_daily_production')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },

  // Monthly summary operations
  async getMonthlySummary(startMonth?: string, endMonth?: string) {
    let query = supabase
      .from('raspberry_monthly_summary')
      .select('*, raspberry_varieties(name)');

    if (startMonth && endMonth) {
      query = query.gte('month', startMonth).lte('month', endMonth);
    }

    const { data, error } = await query.order('month', { ascending: false });

    if (error) throw error;
    return data;
  },

  async updateMonthlySummary(id: string, updates: Partial<RaspberryMonthlySummary>) {
    const { data, error } = await supabase
      .from('raspberry_monthly_summary')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data as RaspberryMonthlySummary;
  },

  async upsertMonthlySummary(summary: Omit<RaspberryMonthlySummary, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('raspberry_monthly_summary')
      .upsert([summary], { onConflict: 'month,variety_id' })
      .select()
      .single();

    if (error) throw error;
    return data as RaspberryMonthlySummary;
  },

  // Sync log operations
  async createSyncLog(log: Omit<ExcelSyncLog, 'id' | 'created_at'>) {
    const { data, error } = await supabase
      .from('excel_sync_log')
      .insert([log])
      .select()
      .single();

    if (error) throw error;
    return data as ExcelSyncLog;
  },

  async getSyncLogs(limit = 20) {
    const { data, error } = await supabase
      .from('excel_sync_log')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) throw error;
    return data as ExcelSyncLog[];
  },

  async updateSyncLog(id: string, updates: Partial<ExcelSyncLog>) {
    const { data, error } = await supabase
      .from('excel_sync_log')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data as ExcelSyncLog;
  },

  // Aggregated data for dashboard
  async getDashboardMetrics() {
    const { data: varieties, error: varietiesError } = await supabase
      .from('raspberry_varieties')
      .select('*');

    if (varietiesError) throw varietiesError;

    const { data: dailyProduction, error: productionError } = await supabase
      .from('raspberry_daily_production')
      .select('*');

    if (productionError) throw productionError;

    const totalProduction = (dailyProduction as any[])?.reduce((sum, p) => sum + (p.total_kg || 0), 0) || 0;
    const activeDays = new Set((dailyProduction as any[])?.map(p => p.date) || []).size;
    const averageDailyProduction = activeDays > 0 ? totalProduction / activeDays : 0;

    const bestVariety = varieties?.reduce((best, current) => {
      const varietyTotal = (dailyProduction as any[])?.reduce((sum, p) =>
        p.variety_id === current.id ? sum + (p.total_kg || 0) : sum, 0
      ) || 0;

      const bestTotal = (dailyProduction as any[])?.reduce((sum, p) =>
        p.variety_id === best.id ? sum + (p.total_kg || 0) : sum, 0
      ) || 0;

      return varietyTotal > bestTotal ? current : best;
    });

    const totalProcess = (dailyProduction as any[])?.reduce((sum, p) => sum + (p.process_kg || 0), 0) || 0;
    const overallProcessPercentage = totalProduction > 0 ? (totalProcess / totalProduction) * 100 : 0;

    return {
      totalProduction,
      averageDailyProduction,
      bestPerformingVariety: bestVariety?.name || 'N/A',
      overallProcessPercentage,
      totalVarieties: varieties?.length || 0,
    };
  },
};
