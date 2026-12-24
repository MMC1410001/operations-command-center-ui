import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { format } from 'date-fns';
import { CheckCircle2, AlertCircle, Clock, XCircle } from 'lucide-react';
import { raspberryQueries } from '@/lib/raspberryQueries';
import { ExcelSyncLog } from '@/lib/supabase';

export const RaspberrySyncPanel = () => {
  const [syncLogs, setSyncLogs] = useState<ExcelSyncLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSyncLogs();
    const interval = setInterval(loadSyncLogs, 10000); // Refresh every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const loadSyncLogs = async () => {
    try {
      const logs = await raspberryQueries.getSyncLogs(50);
      setSyncLogs(logs);
    } catch (error) {
      console.error('Failed to load sync logs', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle2 className="h-5 w-5 text-green-500" />;
      case 'error':
        return <XCircle className="h-5 w-5 text-red-500" />;
      case 'conflict':
        return <AlertCircle className="h-5 w-5 text-yellow-500" />;
      case 'pending':
        return <Clock className="h-5 w-5 text-blue-500" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, any> = {
      success: 'bg-green-100 text-green-800',
      error: 'bg-red-100 text-red-800',
      conflict: 'bg-yellow-100 text-yellow-800',
      pending: 'bg-blue-100 text-blue-800',
    };
    return variants[status] || 'bg-gray-100 text-gray-800';
  };

  const successLogs = syncLogs.filter(log => log.status === 'success');
  const conflictLogs = syncLogs.filter(log => log.status === 'conflict');
  const errorLogs = syncLogs.filter(log => log.status === 'error');

  return (
    <Card>
      <CardHeader>
        <CardTitle>Excel Sync Monitor</CardTitle>
        <CardDescription>Track all Excel import/export operations and sync history</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">All ({syncLogs.length})</TabsTrigger>
            <TabsTrigger value="success">Success ({successLogs.length})</TabsTrigger>
            <TabsTrigger value="conflict">Conflicts ({conflictLogs.length})</TabsTrigger>
            <TabsTrigger value="error">Errors ({errorLogs.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4 mt-4">
            {loading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
                <p className="text-muted-foreground">Loading sync history...</p>
              </div>
            ) : syncLogs.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No sync operations yet. Start by importing or exporting Excel data.
              </div>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {syncLogs.map(log => (
                  <div key={log.id} className="border rounded-lg p-3 hover:bg-muted/50 transition">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 flex-1">
                        {getStatusIcon(log.status)}
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium capitalize">{log.sync_type} - {log.status}</span>
                            <Badge className={getStatusBadge(log.status)}>
                              {log.records_count} records
                            </Badge>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {format(new Date(log.created_at), 'MMM dd, yyyy HH:mm:ss')}
                          </div>
                          {log.conflict_count > 0 && (
                            <div className="text-sm text-yellow-600 mt-1">
                              {log.conflict_count} conflicts detected
                            </div>
                          )}
                          {log.error_message && (
                            <div className="text-sm text-red-600 mt-1">
                              {log.error_message}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="success" className="space-y-4 mt-4">
            {successLogs.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No successful sync operations yet.
              </div>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {successLogs.map(log => (
                  <div key={log.id} className="border rounded-lg p-3 bg-green-50 hover:bg-green-100 transition">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                      <div className="flex-1">
                        <div className="font-medium capitalize text-green-900">
                          {log.sync_type} - Successfully synced {log.records_count} records
                        </div>
                        <div className="text-sm text-green-700">
                          {format(new Date(log.created_at), 'MMM dd, yyyy HH:mm:ss')}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="conflict" className="space-y-4 mt-4">
            {conflictLogs.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No conflicts detected.
              </div>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {conflictLogs.map(log => (
                  <div key={log.id} className="border rounded-lg p-3 bg-yellow-50 hover:bg-yellow-100 transition">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                      <div className="flex-1">
                        <div className="font-medium capitalize text-yellow-900">
                          {log.sync_type} - {log.conflict_count} conflicts
                        </div>
                        <div className="text-sm text-yellow-700">
                          {log.records_count} records processed
                        </div>
                        <div className="text-sm text-yellow-700">
                          {format(new Date(log.created_at), 'MMM dd, yyyy HH:mm:ss')}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="error" className="space-y-4 mt-4">
            {errorLogs.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No errors encountered.
              </div>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {errorLogs.map(log => (
                  <div key={log.id} className="border rounded-lg p-3 bg-red-50 hover:bg-red-100 transition">
                    <div className="flex items-start gap-3">
                      <XCircle className="h-5 w-5 text-red-600 mt-0.5" />
                      <div className="flex-1">
                        <div className="font-medium capitalize text-red-900">
                          {log.sync_type} - Error
                        </div>
                        {log.error_message && (
                          <div className="text-sm text-red-700 mt-1">
                            {log.error_message}
                          </div>
                        )}
                        <div className="text-sm text-red-700">
                          {format(new Date(log.created_at), 'MMM dd, yyyy HH:mm:ss')}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>

        <div className="mt-6 pt-4 border-t">
          <Button onClick={loadSyncLogs} variant="outline" size="sm" className="w-full">
            Refresh History
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
