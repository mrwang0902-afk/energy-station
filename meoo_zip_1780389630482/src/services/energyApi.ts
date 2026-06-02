import { supabase } from '../supabase/client';
import type { Database } from '../supabase/types';

// 能源站相关操作
export async function getEnergyStations() {
  const { data, error } = await supabase
    .from('energy_stations')
    .select('*')
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return data;
}

export async function getEnergyStationById(id: string) {
  const { data, error } = await supabase
    .from('energy_stations')
    .select('*')
    .eq('id', id)
    .single();
  
  if (error) throw error;
  return data;
}

// 设备相关操作
export async function getEquipment(stationId?: string) {
  let query = supabase.from('equipment').select('*');
  if (stationId) {
    query = query.eq('station_id', stationId);
  }
  const { data, error } = await query.order('created_at', { ascending: false });
  
  if (error) throw error;
  return data;
}

export async function getEquipmentById(id: string) {
  const { data, error } = await supabase
    .from('equipment')
    .select('*')
    .eq('id', id)
    .single();
  
  if (error) throw error;
  return data;
}

export async function updateEquipmentStatus(id: string, status: string, loadPercent?: number) {
  const updateData: any = { status };
  if (loadPercent !== undefined) updateData.load_percent = loadPercent;
  
  const { data, error } = await supabase
    .from('equipment')
    .update(updateData)
    .eq('id', id)
    .select();
  
  if (error) throw error;
  if (!data || data.length === 0) throw new Error('更新失败');
  return data[0];
}

// 能耗数据相关操作
export async function getEnergyData(stationId: string, startTime?: string, endTime?: string) {
  let query = supabase.from('energy_data').select('*').eq('station_id', stationId);
  
  if (startTime) query = query.gte('timestamp', startTime);
  if (endTime) query = query.lte('timestamp', endTime);
  
  const { data, error } = await query.order('timestamp', { ascending: false }).limit(1000);
  
  if (error) throw error;
  return data;
}

export async function insertEnergyData(energyData: any) {
  const { data, error } = await supabase
    .from('energy_data')
    .insert(energyData)
    .select();
  
  if (error) throw error;
  if (!data || data.length === 0) throw new Error('插入失败');
  return data[0];
}

// 预警相关操作
export async function getAlerts(stationId?: string, status?: string, level?: string) {
  let query = supabase.from('alerts').select('*');
  
  if (stationId) query = query.eq('station_id', stationId);
  if (status) query = query.eq('status', status);
  if (level) query = query.eq('level', level);
  
  const { data, error } = await query.order('created_at', { ascending: false });
  
  if (error) throw error;
  return data;
}

export async function updateAlertStatus(id: string, status: string, resolvedBy?: string) {
  const updateData: any = { status };
  if (status === 'resolved') {
    updateData.resolved_at = new Date().toISOString();
    if (resolvedBy) updateData.resolved_by = resolvedBy;
  }
  
  const { data, error } = await supabase
    .from('alerts')
    .update(updateData)
    .eq('id', id)
    .select();
  
  if (error) throw error;
  if (!data || data.length === 0) throw new Error('更新失败');
  return data[0];
}

// AI智能建议相关操作
export async function getAIInsights(stationId?: string, type?: string, isApplied?: boolean) {
  let query = supabase.from('ai_insights').select('*');
  
  if (stationId) query = query.eq('station_id', stationId);
  if (type) query = query.eq('type', type);
  if (isApplied !== undefined) query = query.eq('is_applied', isApplied);
  
  const { data, error } = await query.order('created_at', { ascending: false });
  
  if (error) throw error;
  return data;
}

export async function applyAIInsight(id: string) {
  const { data, error } = await supabase
    .from('ai_insights')
    .update({ 
      is_applied: true, 
      applied_at: new Date().toISOString() 
    })
    .eq('id', id)
    .select();
  
  if (error) throw error;
  if (!data || data.length === 0) throw new Error('更新失败');
  return data[0];
}

// 维护记录相关操作
export async function getMaintenanceRecords(equipmentId?: string) {
  let query = supabase.from('maintenance_records').select('*');
  if (equipmentId) query = query.eq('equipment_id', equipmentId);
  
  const { data, error } = await query.order('created_at', { ascending: false });
  
  if (error) throw error;
  return data;
}

export async function createMaintenanceRecord(record: any) {
  const { data, error } = await supabase
    .from('maintenance_records')
    .insert(record)
    .select();
  
  if (error) throw error;
  if (!data || data.length === 0) throw new Error('创建失败');
  return data[0];
}

// 统计数据
export async function getDashboardStats(stationId: string) {
  // 获取最新能耗数据
  const { data: latestData, error: dataError } = await supabase
    .from('energy_data')
    .select('*')
    .eq('station_id', stationId)
    .order('timestamp', { ascending: false })
    .limit(1)
    .single();
  
  if (dataError && dataError.code !== 'PGRST116') throw dataError;
  
  // 获取活跃预警数
  const { count: alertCount, error: alertError } = await supabase
    .from('alerts')
    .select('*', { count: 'exact', head: true })
    .eq('station_id', stationId)
    .eq('status', 'unread');
  
  if (alertError) throw alertError;
  
  // 获取运行中设备数
  const { count: runningCount, error: equipError } = await supabase
    .from('equipment')
    .select('*', { count: 'exact', head: true })
    .eq('station_id', stationId)
    .eq('status', 'running');
  
  if (equipError) throw equipError;
  
  return {
    currentLoad: latestData?.cooling_load_kw || 0,
    todayConsumption: latestData?.power_consumption_kwh || 0,
    efficiency: latestData?.efficiency_percent || 0,
    activeAlerts: alertCount || 0,
    costToday: latestData?.cost_yuan || 0,
    runningEquipment: runningCount || 0,
  };
}
