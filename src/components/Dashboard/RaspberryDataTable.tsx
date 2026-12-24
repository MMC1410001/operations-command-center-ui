import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { toast } from 'sonner';
import { Plus, Trash2, Edit2 } from 'lucide-react';
import { RaspberryDailyProduction, RaspberryVariety } from '@/lib/supabase';
import { raspberryQueries } from '@/lib/raspberryQueries';

interface RaspberryDataTableProps {
  data: any[];
  varieties: RaspberryVariety[];
  isLoading: boolean;
  onDataChange: () => void;
}

export const RaspberryDataTable = ({ data, varieties, isLoading, onDataChange }: RaspberryDataTableProps) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editData, setEditData] = useState<any>({});
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newRecord, setNewRecord] = useState({
    date: new Date().toISOString().split('T')[0],
    variety_id: varieties[0]?.id || '',
    good_quality_kg: 0,
    small_size_kg: 0,
    red_kg: 0,
    process_kg: 0,
    total_kg: 0,
  });

  const handleEdit = (record: any) => {
    setEditingId(record.id);
    setEditData({ ...record });
  };

  const handleSaveEdit = async () => {
    try {
      await raspberryQueries.updateDailyProduction(editingId!, {
        ...editData,
        updated_at: new Date().toISOString(),
      });

      toast.success('Record updated successfully');
      setEditingId(null);
      onDataChange();
    } catch (error) {
      toast.error('Failed to update record');
      console.error(error);
    }
  };

  const handleDelete = async () => {
    try {
      await raspberryQueries.deleteDailyProduction(deleteId!);
      toast.success('Record deleted successfully');
      setDeleteId(null);
      onDataChange();
    } catch (error) {
      toast.error('Failed to delete record');
      console.error(error);
    }
  };

  const handleAddRecord = async () => {
    try {
      if (!newRecord.variety_id || !newRecord.date) {
        toast.error('Please fill in all required fields');
        return;
      }

      await raspberryQueries.insertDailyProduction({
        date: newRecord.date,
        variety_id: newRecord.variety_id,
        good_quality_kg: newRecord.good_quality_kg,
        small_size_kg: newRecord.small_size_kg,
        red_kg: newRecord.red_kg,
        process_kg: newRecord.process_kg,
        total_kg: newRecord.total_kg,
        synced_at: new Date().toISOString(),
      });

      toast.success('Record added successfully');
      setShowAddForm(false);
      setNewRecord({
        date: new Date().toISOString().split('T')[0],
        variety_id: varieties[0]?.id || '',
        good_quality_kg: 0,
        small_size_kg: 0,
        red_kg: 0,
        process_kg: 0,
        total_kg: 0,
      });
      onDataChange();
    } catch (error) {
      toast.error('Failed to add record');
      console.error(error);
    }
  };

  const getVarietyName = (varietyId: string) => {
    return varieties.find(v => v.id === varietyId)?.name || 'Unknown';
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Production Records</CardTitle>
            <CardDescription>Manage daily production data</CardDescription>
          </div>
          <Button onClick={() => setShowAddForm(!showAddForm)} size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Record
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {showAddForm && (
          <div className="border rounded-lg p-4 space-y-4 bg-muted/30">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Date</label>
                <Input
                  type="date"
                  value={newRecord.date}
                  onChange={(e) => setNewRecord({ ...newRecord, date: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Variety</label>
                <Select value={newRecord.variety_id} onValueChange={(value) => setNewRecord({ ...newRecord, variety_id: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {varieties.map(v => (
                      <SelectItem key={v.id} value={v.id}>{v.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Good Quality (kg)</label>
                <Input
                  type="number"
                  step="0.01"
                  value={newRecord.good_quality_kg}
                  onChange={(e) => setNewRecord({ ...newRecord, good_quality_kg: parseFloat(e.target.value) || 0 })}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Small Size (kg)</label>
                <Input
                  type="number"
                  step="0.01"
                  value={newRecord.small_size_kg}
                  onChange={(e) => setNewRecord({ ...newRecord, small_size_kg: parseFloat(e.target.value) || 0 })}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Red (kg)</label>
                <Input
                  type="number"
                  step="0.01"
                  value={newRecord.red_kg}
                  onChange={(e) => setNewRecord({ ...newRecord, red_kg: parseFloat(e.target.value) || 0 })}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Process (kg)</label>
                <Input
                  type="number"
                  step="0.01"
                  value={newRecord.process_kg}
                  onChange={(e) => setNewRecord({ ...newRecord, process_kg: parseFloat(e.target.value) || 0 })}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Total (kg)</label>
                <Input
                  type="number"
                  step="0.01"
                  value={newRecord.total_kg}
                  onChange={(e) => setNewRecord({ ...newRecord, total_kg: parseFloat(e.target.value) || 0 })}
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button onClick={handleAddRecord} size="sm">Save</Button>
              <Button onClick={() => setShowAddForm(false)} variant="outline" size="sm">Cancel</Button>
            </div>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b">
              <tr>
                <th className="text-left py-2 px-3 font-medium">Date</th>
                <th className="text-left py-2 px-3 font-medium">Variety</th>
                <th className="text-right py-2 px-3 font-medium">Good (kg)</th>
                <th className="text-right py-2 px-3 font-medium">Small (kg)</th>
                <th className="text-right py-2 px-3 font-medium">Red (kg)</th>
                <th className="text-right py-2 px-3 font-medium">Process (kg)</th>
                <th className="text-right py-2 px-3 font-medium">Total (kg)</th>
                <th className="text-center py-2 px-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data?.map((record) => (
                <tr key={record.id} className="border-b hover:bg-muted/50">
                  {editingId === record.id ? (
                    <>
                      <td className="py-2 px-3">
                        <Input type="date" value={editData.date} onChange={(e) => setEditData({ ...editData, date: e.target.value })} className="h-8" />
                      </td>
                      <td className="py-2 px-3">{getVarietyName(editData.variety_id)}</td>
                      <td className="py-2 px-3">
                        <Input type="number" step="0.01" value={editData.good_quality_kg} onChange={(e) => setEditData({ ...editData, good_quality_kg: parseFloat(e.target.value) })} className="h-8 text-right" />
                      </td>
                      <td className="py-2 px-3">
                        <Input type="number" step="0.01" value={editData.small_size_kg} onChange={(e) => setEditData({ ...editData, small_size_kg: parseFloat(e.target.value) })} className="h-8 text-right" />
                      </td>
                      <td className="py-2 px-3">
                        <Input type="number" step="0.01" value={editData.red_kg} onChange={(e) => setEditData({ ...editData, red_kg: parseFloat(e.target.value) })} className="h-8 text-right" />
                      </td>
                      <td className="py-2 px-3">
                        <Input type="number" step="0.01" value={editData.process_kg} onChange={(e) => setEditData({ ...editData, process_kg: parseFloat(e.target.value) })} className="h-8 text-right" />
                      </td>
                      <td className="py-2 px-3">
                        <Input type="number" step="0.01" value={editData.total_kg} onChange={(e) => setEditData({ ...editData, total_kg: parseFloat(e.target.value) })} className="h-8 text-right" />
                      </td>
                      <td className="py-2 px-3 text-center">
                        <div className="flex gap-2 justify-center">
                          <Button onClick={handleSaveEdit} size="sm" variant="default">Save</Button>
                          <Button onClick={() => setEditingId(null)} size="sm" variant="outline">Cancel</Button>
                        </div>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="py-2 px-3">{record.date}</td>
                      <td className="py-2 px-3">{getVarietyName(record.variety_id)}</td>
                      <td className="py-2 px-3 text-right">{record.good_quality_kg?.toFixed(2)}</td>
                      <td className="py-2 px-3 text-right">{record.small_size_kg?.toFixed(2)}</td>
                      <td className="py-2 px-3 text-right">{record.red_kg?.toFixed(2)}</td>
                      <td className="py-2 px-3 text-right">{record.process_kg?.toFixed(2)}</td>
                      <td className="py-2 px-3 text-right font-medium">{record.total_kg?.toFixed(2)}</td>
                      <td className="py-2 px-3 text-center">
                        <div className="flex gap-2 justify-center">
                          <Button onClick={() => handleEdit(record)} size="sm" variant="ghost">
                            <Edit2 className="h-4 w-4" />
                          </Button>
                          <Button onClick={() => setDeleteId(record.id)} size="sm" variant="ghost" className="text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>

          {(!data || data.length === 0) && (
            <div className="text-center py-8 text-muted-foreground">
              No records found. Start by adding a new record or importing Excel data.
            </div>
          )}
        </div>
      </CardContent>

      <AlertDialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogTitle>Delete Record</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to delete this production record? This action cannot be undone.
          </AlertDialogDescription>
          <div className="flex gap-3 justify-end">
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
};
