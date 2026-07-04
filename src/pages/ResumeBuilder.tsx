import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, Eye, User, GraduationCap, Briefcase, Code, Award, EyeOff, Save, Sun, Moon, Settings as SettingsIcon } from 'lucide-react';
import SettingsPanel from '@/components/resume/SettingsPanel';

import PersonalInfoForm from '@/components/resume/PersonalInfoForm';
import EducationForm from '@/components/resume/EducationForm';
import ExperienceForm from '@/components/resume/ExperienceForm';
import ProjectsForm from '@/components/resume/ProjectsForm';
import SkillsForm from '@/components/resume/SkillsForm';
import ResumePreview from '@/components/resume/ResumePreview';

import { ResumeData } from '@/types/resume';
import { generatePDF } from '@/utils/pdfGenerator';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useToast } from '@/hooks/use-toast';

const API_BASE_URL = 'http://localhost:5000/api';

const ResumeBuilder: React.FC = () => {

  const [resumeData, setResumeData] = useState<ResumeData>({
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      location: '',
      website: '',
      linkedin: '',
      summary: ''
    },
    education: [],
    experience: [],
    projects: [],
    skills: []
  });

  const [showPreview, setShowPreview] = useState(false);
  const [resumeId, setResumeId] = useState<string | null>(null);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [lastSavedAt, setLastSavedAt] = useState<number | null>(null);
  const autosaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const stored = localStorage.getItem('theme');
      if (stored === 'dark' || stored === 'light') return stored;
    } catch (e) {}
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [editorSettings, setEditorSettings] = useState(() => {
    try {
      const s = localStorage.getItem('editorSettings');
      if (s) return JSON.parse(s);
    } catch (e) {}
    return { font: 'sans', spacing: 'normal', template: 'modern' } as const;
  });

  useEffect(() => {
    try { localStorage.setItem('editorSettings', JSON.stringify(editorSettings)); } catch (e) {}
  }, [editorSettings]);

  const queryClient = useQueryClient();
  const { toast } = useToast();

  // FETCH
  const { data: fetchedResume, isLoading } = useQuery({
    queryKey: ['resume'],
    queryFn: async () => {
      const res = await fetch(`${API_BASE_URL}/resumes`);
      if (!res.ok) throw new Error('Fetch failed');
      const data = await res.json();
      return data.length > 0 ? data[0] : null;
    }
  });

  // SAVE
  const saveMutation = useMutation({
    mutationFn: async (data: ResumeData) => {
      const method = resumeId ? 'PUT' : 'POST';
      const url = resumeId
        ? `${API_BASE_URL}/resumes/${resumeId}`
        : `${API_BASE_URL}/resumes`;

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      if (!res.ok) throw new Error('Save failed');
      return res.json();
    },
    onSuccess: (data) => {
      setResumeId(data.id ?? data._id);
      queryClient.invalidateQueries({ queryKey: ['resume'] });
      setSaveStatus('saved');
      setLastSavedAt(Date.now());
    }
  });

  // LOAD DATA
  useEffect(() => {
    if (fetchedResume) {
      setResumeData(fetchedResume);
      setResumeId(fetchedResume.id ?? fetchedResume._id ?? null);
    }
  }, [fetchedResume]);

  // Autosave with debounce
  const triggerSave = useCallback((data: ResumeData) => {
    setSaveStatus('saving');
    saveMutation.mutate(data, {
      onError: () => setSaveStatus('error')
    });
  }, [saveMutation]);

  useEffect(() => {
    // don't autosave while initial load
    if (!fetchedResume && !resumeId && JSON.stringify(resumeData) === JSON.stringify({
      personalInfo: { fullName: '', email: '', phone: '', location: '', website: '', linkedin: '', summary: '' },
      education: [], experience: [], projects: [], skills: []
    })) return;

    if (autosaveTimer.current) clearTimeout(autosaveTimer.current);
    autosaveTimer.current = setTimeout(() => {
      const errors = validateResumeData(resumeData);
      if (errors.length > 0) {
        setSaveStatus('error');
        toast({ title: 'Validation error', description: errors[0], variant: 'destructive' });
        return;
      }
      triggerSave(resumeData);
    }, 1500);

    return () => {
      if (autosaveTimer.current) clearTimeout(autosaveTimer.current);
    };
  }, [resumeData, triggerSave]);

  const updateResumeData = <K extends keyof ResumeData>(
    field: K,
    value: ResumeData[K]
  ) => {
    setResumeData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const validateResumeData = (data: ResumeData) => {
    const errors: string[] = [];
    // Personal
    if (!data.personalInfo.fullName?.trim()) errors.push('Full name is required.');
    if (!data.personalInfo.email?.trim()) errors.push('Email is required.');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.personalInfo.email)) errors.push('Email is invalid.');

    // Education
    for (const edu of data.education || []) {
      if (!edu.institution?.trim()) { errors.push('All education entries require an institution.'); break; }
      if (!edu.degree?.trim()) { errors.push('All education entries require a degree.'); break; }
    }

    // Experience
    for (const exp of data.experience || []) {
      if (!exp.company?.trim()) { errors.push('All experience entries require a company.'); break; }
      if (!exp.position?.trim()) { errors.push('All experience entries require a position.'); break; }
    }

    // Projects
    for (const p of data.projects || []) {
      if (!p.name?.trim()) { errors.push('All projects require a name.'); break; }
    }

    // Skills
    for (const s of data.skills || []) {
      if (!s.category?.trim()) { errors.push('All skill categories require a name.'); break; }
    }

    return errors;
  };

  const handleSave = () => {
    setSaveStatus('saving');
    saveMutation.mutate(resumeData, {
      onError: () => setSaveStatus('error')
    });
  };

  const handleDownloadPDF = async () => {
    const fileName = resumeData.personalInfo.fullName
      ? `${resumeData.personalInfo.fullName.replace(/\s+/g, '_')}_${editorSettings.template}_Resume.pdf`
      : `Resume_${editorSettings.template}.pdf`;
    await generatePDF(resumeData, { fileName, scale: 2 });
  };

  const tabItems = [
    { value: 'personal', label: 'Personal', icon: User },
    { value: 'education', label: 'Education', icon: GraduationCap },
    { value: 'experience', label: 'Experience', icon: Briefcase },
    { value: 'projects', label: 'Projects', icon: Code },
    { value: 'skills', label: 'Skills', icon: Award }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto">

        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            Loading...
          </div>
        ) : (
          <>
            {/* HEADER / TOOLBAR */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4" style={{
              background: 'linear-gradient(90deg, hsl(var(--primary)) 0%, rgba(10,10,10,0.02) 100%)',
              padding: '1rem',
              borderRadius: '0.75rem',
              boxShadow: '0 6px 20px rgba(16,24,40,0.06)'
            }}>
              <div className="flex items-center gap-4">
                <h1 className="text-3xl font-extrabold text-white">Resume Builder</h1>
                <div className="text-sm text-primary-foreground">Create a polished resume — live preview & autosave</div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <span className={`px-2 py-1 rounded-md text-xs ${saveStatus === 'saved' ? 'bg-green-100 text-green-700' : saveStatus === 'saving' ? 'bg-yellow-100 text-yellow-700' : saveStatus === 'error' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-600'}`}>
                    {saveStatus === 'saving' ? 'Saving...' : saveStatus === 'saved' ? 'Saved' : saveStatus === 'error' ? 'Save error' : 'Idle'}
                  </span>
                  {lastSavedAt && <span className="text-xs text-slate-400">{new Date(lastSavedAt).toLocaleTimeString()}</span>}
                </div>

                <Button onClick={handleSave} className="hidden md:inline-flex">
                  <Save className="w-4 h-4 mr-2" />
                  Save Now
                </Button>

                <Button variant="outline" onClick={() => setShowPreview(!showPreview)}>
                  {showPreview ? <EyeOff /> : <Eye />}
                </Button>

                <Button onClick={handleDownloadPDF}>
                  <Download className="w-4 h-4 mr-2" />
                  PDF
                </Button>
                <Button variant="ghost" className="hidden md:inline-flex" title="Settings" onClick={() => setSettingsOpen(true)}>
                  <SettingsIcon className="w-4 h-4" />
                </Button>

                <Button
                  variant="ghost"
                  className="hidden md:inline-flex"
                  title="Toggle theme"
                  onClick={() => {
                    const next = theme === 'dark' ? 'light' : 'dark';
                    setTheme(next);
                    try { localStorage.setItem('theme', next); } catch (e) {}
                    if (next === 'dark') document.documentElement.classList.add('dark');
                    else document.documentElement.classList.remove('dark');
                  }}
                >
                  {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </Button>
              </div>
            </div>

            <div className="grid lg:grid-cols-[1fr,420px] gap-6 items-start">

              {/* FORM */}
              <Card className="min-h-[60vh]">
                <CardHeader>
                  <CardTitle>Build Resume</CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  <Tabs defaultValue="personal">

                    <TabsList className="grid grid-cols-5">
                      {tabItems.map((tab) => {
                        const Icon = tab.icon;
                        return (
                          <TabsTrigger key={tab.value} value={tab.value}>
                            <div className="flex items-center gap-2">
                              <Icon className="w-4 h-4" />
                              <span className="text-xs hidden sm:inline-block">{tab.label}</span>
                            </div>
                          </TabsTrigger>
                        );
                      })}
                    </TabsList>

                    <TabsContent value="personal">
                      <PersonalInfoForm
                        data={resumeData.personalInfo}
                        onChange={(d) => updateResumeData('personalInfo', d)}
                      />
                    </TabsContent>

                    <TabsContent value="education">
                      <EducationForm
                        data={resumeData.education}
                        onChange={(d) => updateResumeData('education', d)}
                      />
                    </TabsContent>

                    <TabsContent value="experience">
                      <ExperienceForm
                        data={resumeData.experience}
                        onChange={(d) => updateResumeData('experience', d)}
                      />
                    </TabsContent>

                    <TabsContent value="projects">
                      <ProjectsForm
                        data={resumeData.projects}
                        onChange={(d) => updateResumeData('projects', d)}
                      />
                    </TabsContent>

                    <TabsContent value="skills">
                      <SkillsForm
                        data={resumeData.skills}
                        onChange={(d) => updateResumeData('skills', d)}
                      />
                    </TabsContent>

                  </Tabs>
                </CardContent>
              </Card>

              {/* PREVIEW */}
              <div className={`${showPreview ? '' : 'hidden lg:block'}`}>
                <Card className="sticky top-6">
                        <CardHeader>
                          <CardTitle>Preview</CardTitle>
                        </CardHeader>

                        <CardContent className="overflow-auto max-h-[75vh]">
                          <div style={{
                            fontFamily: editorSettings.font === 'serif' ? 'Georgia, serif' : editorSettings.font === 'mono' ? 'ui-monospace, SFMono-Regular, Menlo, Monaco, monospace' : 'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI"',
                            lineHeight: editorSettings.spacing === 'compact' ? 1.15 : editorSettings.spacing === 'spacious' ? 1.8 : 1.45,
                            padding: editorSettings.spacing === 'compact' ? '8px' : editorSettings.spacing === 'spacious' ? '20px' : '12px',
                          }}>
                            <ResumePreview data={resumeData} template={editorSettings.template} />
                          </div>
                        </CardContent>
                </Card>
              </div>
                  <SettingsPanel open={settingsOpen} onClose={() => setSettingsOpen(false)} settings={editorSettings} onChange={(s) => setEditorSettings(s)} />

            </div>
          </>
        )}

      </div>
    </div>
  );
};

export default ResumeBuilder;  