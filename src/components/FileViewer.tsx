'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Label } from '@/components/ui/label';
import { Download, Save, Copy, Check } from 'lucide-react';

interface FileData {
  path: string;
  content: string;
}

interface FileViewerProps {
  file: FileData | undefined;
  loading: boolean;
  onSave: (content: string) => void;
  onSaveClick: () => void;
  readOnly?: boolean;
}

export function FileViewer({ file, loading, onSave, onSaveClick, readOnly = false }: FileViewerProps) {
  const [content, setContent] = useState('');
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!file) {
    return (
      <div className="flex h-full items-center justify-center text-muted-foreground">
        No file loaded
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <Card className="h-full flex flex-col">
        <CardHeader className="flex-shrink-0">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              <span className="font-mono text-xs text-muted-foreground">{file.path}</span>
            </CardTitle>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  navigator.clipboard.writeText(content);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
                title="Copy to clipboard"
              >
                {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  const blob = new Blob([content], { type: 'text/plain' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = file.path.split('/').pop() || 'file.txt';
                  a.click();
                  URL.revokeObjectURL(url);
                }}
                title="Download"
              >
                <Download className="h-4 w-4" />
              </Button>
              {!readOnly && (
                <Button
                  variant={saved ? 'default' : 'outline'}
                  size="sm"
                  onClick={onSaveClick}
                  disabled={saved}
                >
                  <Save className="mr-2 h-4 w-4" />
                  {saved ? 'Saved' : 'Save'}
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex-1 p-0">
          <ScrollArea className="h-full">
            <Textarea
              value={content}
              onChange={(e) => {
                const newContent = e.target.value;
                setContent(newContent);
                onSave(newContent);
                setSaved(false);
              }}
              readOnly={readOnly}
              className="h-full min-h-[500px] font-mono text-sm resize-none border-none focus-visible:ring-0 focus-visible:ring-offset-0 p-4 bg-transparent placeholder:text-muted-foreground/50"
              placeholder={readOnly ? 'Read-only file' : 'Edit file content...'}
              spellCheck={false}
            />
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}