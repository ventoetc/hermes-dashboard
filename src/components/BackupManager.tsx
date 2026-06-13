'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Download, RotateCcw, Plus, FileText, Trash2 } from 'lucide-react';

interface SessionFile {
  name: string;
  path: string;
  size: number;
  mtime: Date;
}

interface BackupManagerProps {
  backups: SessionFile[];
  selectedBackup: string | null;
  onSelectBackup: (name: string | null) => void;
  onRefresh: () => void;
  backupContent: string;
}

export function BackupManager({ backups, selectedBackup, onSelectBackup, onRefresh, backupContent }: BackupManagerProps) {
  const [creating, setCreating] = useState(false);

  const handleCreateBackup = async () => {
    setCreating(true);
    try {
      const res = await fetch('http://localhost:3001/api/backup/create', {
        method: 'POST',
        credentials: 'include'
      });
      if (res.ok) {
        toast.success('Backup created');
        onRefresh();
      } else {
        const data = await res.json();
        toast.error(data.error || 'Backup failed');
      }
    } catch {
      toast.error('Backup failed');
    } finally {
      setCreating(false);
    }
  };

  const handleDownload = async (filename: string) => {
    try {
      const res = await fetch(`http://localhost:3001/api/download/backup/${filename}`, {
        credentials: 'include'
      });
      if (res.ok) {
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
      }
    } catch {
      toast.error('Download failed');
    }
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b p-4">
        <div className="flex items-center gap-4">
          <CardTitle className="text-lg">Backups</CardTitle>
          <Button variant="outline" size="sm" onClick={onRefresh} disabled={creating}>
            <RotateCcw className={`mr-2 h-4 w-4 ${creating ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button size="sm" onClick={handleCreateBackup} disabled={creating}>
            <Plus className="mr-2 h-4 w-4" />
            Create Backup
          </Button>
        </div>
      </div>
      <div className="flex-1 flex overflow-hidden">
        <ScrollArea className="w-72 border-r flex-shrink-0">
          <div className="p-4 space-y-2">
            {backups.map((backup) => (
              <div
                key={backup.name}
                className={`flex items-center justify-between p-2 rounded-lg transition-colors ${
                  selectedBackup === backup.name
                    ? 'bg-primary text-primary-foreground'
                    : 'hover:bg-accent hover:text-accent-foreground'
                }`}
                onClick={() => onSelectBackup(selectedBackup === backup.name ? null : backup.name)}
              >
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <FileText className="h-4 w-4 flex-shrink-0" />
                  <span className="truncate text-sm">{backup.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="text-xs">
                    {(backup.size / 1024).toFixed(1)} KB
                  </Badge>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDownload(backup.name);
                    }}
                    title="Download"
                  >
                    <Download className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))}
            {backups.length === 0 && (
              <p className="text-center text-muted-foreground py-8 text-sm">No backups found</p>
            )}
          </div>
        </ScrollArea>
        <Separator orientation="vertical" className="h-full" />
        <div className="flex-1 p-4 overflow-auto">
          {selectedBackup ? (
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  {selectedBackup}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 p-0">
                <ScrollArea className="h-full">
                  <Textarea
                    value={backupContent}
                    readOnly
                    className="h-full min-h-[500px] font-mono text-sm resize-none border-none focus-visible:ring-0 focus-visible:ring-offset-0 p-4 bg-transparent"
                    spellCheck={false}
                  />
                </ScrollArea>
              </CardContent>
            </Card>
          ) : (
            <div className="flex h-full items-center justify-center text-muted-foreground">
              Select a backup to view or create a new one
            </div>
          )}
        </div>
      </div>
    </div>
  );
}