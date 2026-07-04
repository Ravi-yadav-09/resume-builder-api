import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { X, Type, LayoutGrid, AlignJustify } from 'lucide-react';

type Settings = {
  font: 'sans' | 'serif' | 'mono';
  spacing: 'compact' | 'normal' | 'spacious';
  template: 'modern' | 'classic';
};

interface Props {
  open: boolean;
  onClose: () => void;
  settings: Settings;
  onChange: (s: Settings) => void;
}

const SettingsPanel: React.FC<Props> = ({ open, onClose, settings, onChange }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-end p-6">
      <div className="w-full max-w-sm">
        <Card className="shadow-lg">
          <CardHeader>
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-2">
                <LayoutGrid className="w-5 h-5 text-slate-600" />
                <CardTitle>Editor Settings</CardTitle>
              </div>
              <Button variant="ghost" size="sm" onClick={onClose} aria-label="Close settings">
                <X className="w-4 h-4 text-slate-600" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="mb-2 flex items-center gap-2"><Type className="w-4 h-4" /> Font</Label>
              <div className="flex gap-2">
                <button className={`px-3 py-1 rounded border ${settings.font === 'sans' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-200'}`} onClick={() => onChange({ ...settings, font: 'sans' })}>Sans</button>
                <button className={`px-3 py-1 rounded border ${settings.font === 'serif' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-200'}`} onClick={() => onChange({ ...settings, font: 'serif' })}>Serif</button>
                <button className={`px-3 py-1 rounded border ${settings.font === 'mono' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-200'}`} onClick={() => onChange({ ...settings, font: 'mono' })}>Mono</button>
              </div>
            </div>

            <div>
              <Label className="mb-2 flex items-center gap-2"><AlignJustify className="w-4 h-4" /> Spacing</Label>
              <div className="flex gap-2">
                <button className={`px-3 py-1 rounded border ${settings.spacing === 'compact' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-200'}`} onClick={() => onChange({ ...settings, spacing: 'compact' })}>Compact</button>
                <button className={`px-3 py-1 rounded border ${settings.spacing === 'normal' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-200'}`} onClick={() => onChange({ ...settings, spacing: 'normal' })}>Normal</button>
                <button className={`px-3 py-1 rounded border ${settings.spacing === 'spacious' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-200'}`} onClick={() => onChange({ ...settings, spacing: 'spacious' })}>Spacious</button>
              </div>
            </div>

            <div>
              <Label className="mb-2 flex items-center gap-2"><LayoutGrid className="w-4 h-4" /> Template</Label>
              <div className="flex gap-2">
                <button className={`px-3 py-1 rounded border ${settings.template === 'modern' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-200'}`} onClick={() => onChange({ ...settings, template: 'modern' })}>Modern</button>
                <button className={`px-3 py-1 rounded border ${settings.template === 'classic' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-200'}`} onClick={() => onChange({ ...settings, template: 'classic' })}>Classic</button>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={onClose}>Close</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SettingsPanel;
