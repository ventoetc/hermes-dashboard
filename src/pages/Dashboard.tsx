import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Download, Save, RotateCcw, FileText, Database, Settings, LogOut, ChevronRight } from 'lucide-react';
import { FileViewer } from '@/components/FileViewer';
import { BackupManager } from '@/components/BackupManager';

interface FileData {
  path: string;
  content: string;
}

interface SessionFile {
  name: string;
  path: string;
  size: number;
  mtime: Date;
}

export function Dashboard({ onLogout }: { onLogout: () => void }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'soul' | 'memory' | 'user' | 'config' | 'sessions' | 'backups'>('soul');
  const [files, setFiles] = useState<Record<string, FileData>>({});
  const [sessions, setSessions] = useState<SessionFile[]>([]);
  const [backups, setBackups] = useState<SessionFile[]>([]);
  const [loading, setLoading] = useState<Record<string, boolean>>({});
  const [selectedSession, setSelectedSession] = useState<string | null>(null);
  const [selectedBackup, setSelectedBackup] = useState<string | null>(null);
  const [sessionContent, setSessionContent] = useState<string>('');
  const [backupContent, setBackupContent] = useState<string>('');

  const fetchFile = async (key: string, endpoint: string) => {
    setLoading(prev => ({ ...prev, [key]: true }));
    try {
      const res = await fetch(`http://localhost:3001/api/files/${endpoint}`, {
        credentials: 'include'
      });
      if (res.ok) {
        const data = await res.json();
        setFiles(prev => ({ ...prev, [key]: { path: data.path, content: data.content } }));
      }
    } catch {
      toast.error(`Failed to load ${endpoint}`);
    } finally {
      setLoading(prev => ({ ...prev, [key]: false }));
    }
  };

  const fetchSessions = async () => {
    try {
      const res = await fetch('http://localhost:3001/api/files/sessions', {
        credentials: 'include'
      });
      if (res.ok) {
        const data = await res.json();
        setSessions(data.files || []);
      }
    } catch {
      toast.error('Failed to load sessions');
    }
  };

  const fetchBackups = async () => {
    try {
      const res = await fetch('http://localhost:3001/api/files/backups', {
        credentials: 'include'
      });
      if (res.ok) {
        const data = await res.json();
        setBackups(data.files || []);
      }
    } catch {
      toast.error('Failed to load backups');
    }
  };

  const fetchSessionContent = async (filename: string) => {
    try {
      const res = await fetch(`http://localhost:3001/api/files/session/${filename}`, {
        credentials: 'include'
      });
      if (res.ok) {
        const data = await res.json();
        setSessionContent(data.content || '');
      }
    } catch {
      toast.error('Failed to load session');
    }
  };

  const fetchBackupContent = async (filename: string) => {
    try {
      const res = await fetch(`http://localhost:3001/api/files/backup/${filename}`, {
        credentials: 'include'
      });
      if (res.ok) {
        const data = await res.json();
        setBackupContent(data.content || '');
      }
    } catch {
      toast.error('Failed to load backup');
    }
  };

  const handleSave = async (key: string) => {
    const file = files[key];
    if (!file) return;
    
    try {
      const res = await fetch('http://localhost:3001/api/files/write', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ path: file.path, content: file.content })
      });
      if (res.ok) {
        toast.success(`${key} saved successfully`);
      } else {
        toast.error('Save failed');
      }
    } catch {
      toast.error('Save failed');
    }
  };

  const handleLogout = async () => {
    await fetch('http://localhost:3001/api/auth/logout', {
      method: 'POST',
      credentials: 'include'
    });
    onLogout();
    navigate('/login');
  };

  useEffect(() => {
    fetchFile('soul', 'soul');
    fetchFile('memory', 'memory');
    fetchFile('user', 'user');
    fetchFile('config', 'config');
    fetchSessions();
    fetchBackups();
  }, []);

  useEffect(() => {
    if (selectedSession) {
      fetchSessionContent(selectedSession);
    }
  }, [selectedSession]);

  useEffect(() => {
    if (selectedBackup) {
      fetchBackupContent(selectedBackup);
    }
  }, [selectedBackup]);

  const tabs = [
    { id: 'soul', label: 'SOUL.md', icon: FileText },
    { id: 'memory', label: 'MEMORY.md', icon: Database },
    { id: 'user', label: 'USER.md', icon: FileText },
    { id: 'config', label: 'config.yaml', icon: Settings },
    { id: 'sessions', label: 'Sessions', icon: Database },
    { id: 'backups', label: 'Backups', icon: RotateCcw },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'soul':
      case 'memory':
      case 'user':
      case 'config':
        return (
          <FileViewer
            file={files[activeTab]}
            loading={loading[activeTab]}
            onSave={(content) => {
              setFiles(prev => ({ ...prev, [activeTab]: { ...prev[activeTab]!, content } }));
            }}
            onSaveClick={() => handleSave(activeTab)}
            readOnly={activeTab === 'config'}
          />
        );
      case 'sessions':
        return (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between border-b p-4">
              <CardTitle className="text-lg">Session Files</CardTitle>
              <Button variant="outline" size="sm" onClick={fetchSessions}>
                <RotateCcw className="mr-2 h-4 w-4" />
                Refresh
              </Button>
            </div>
            <div className="flex-1 flex overflow-hidden">
              <ScrollArea className="w-72 border-r flex-shrink-0">
                <div className="p-4 space-y-2">
                  {sessions.map((session) => (
                    <Button
                      key={session.name}
                      variant={selectedSession === session.name ? 'default' : 'ghost'}
                      className="w-full justify-start gap-2 text-left"
                      onClick={() => setSelectedSession(session.name)}
                    >
                      <FileText className="h-4 w-4" />
                      <span className="truncate flex-1">{session.name}</span>
                      <Badge variant="secondary" className="text-xs">
                        {(session.size / 1024).toFixed(1)} KB
                      </Badge>
                    </Button>
                  ))}
                  {sessions.length === 0 && (
                    <p className="text-center text-muted-foreground py-8">No sessions found</p>
                  )}
                </div>
              </ScrollArea>
              <Separator orientation="vertical" className="h-full" />
              <div className="flex-1 p-4 overflow-auto">
                {selectedSession ? (
                  <FileViewer
                    file={{ path: selectedSession, content: sessionContent }}
                    loading={false}
                    readOnly
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-muted-foreground">
                    Select a session to view
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      case 'backups':
        return (
          <BackupManager
            backups={backups}
            selectedBackup={selectedBackup}
            onSelectBackup={setSelectedBackup}
            onRefresh={fetchBackups}
            backupContent={backupContent}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-background">
      <aside className="w-64 border-r bg-card flex flex-col">
        <div className="p-4 border-b">
          <h1 className="font-mono text-xl font-bold">Hermes Dashboard</h1>
          <p className="text-sm text-muted-foreground">Clawdia's memory viewer</p>
        </div>
        <nav className="flex-1 p-2 overflow-y-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab} orientation="vertical" className="w-full">
            <TabsList className="flex-col w-full" aria-label="File tabs">
              {tabs.map((tab) => (
                <TabsTrigger key={tab.id} value={tab.id} className="justify-start gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <tab.icon className="h-4 w-4" />
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </nav>
        <div className="p-4 border-t">
          <Button variant="outline" className="w-full justify-start gap-2" onClick={() => navigate('/showcase')}>
            <ChevronRight className="h-4 w-4" />
            Component Showcase
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2 mt-2" onClick={handleLogout}>
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </aside>
      <main className="flex-1 overflow-hidden">
        <TabsContent value={activeTab} className="h-full">
          {renderTabContent()}
        </TabsContent>
      </main>
    </div>
  );
}