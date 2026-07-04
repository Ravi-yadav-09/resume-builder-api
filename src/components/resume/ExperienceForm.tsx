
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Trash2 } from 'lucide-react';
import { Experience } from '@/types/resume';

interface ExperienceFormProps {
  data: Experience[];
  onChange: (data: Experience[]) => void;
}

const ExperienceForm: React.FC<ExperienceFormProps> = ({ data, onChange }) => {
  const [errors, setErrors] = useState<Record<string, Partial<Record<keyof Experience, string>>>>({});

  const validateExperience = (id: string, field: keyof Experience, value: string) => {
    setErrors(prev => {
      const entry = prev[id] || {};
      let err = '';
      if ((field === 'company' || field === 'position' || field === 'description') && !value.trim()) err = 'Required';
      return { ...prev, [id]: { ...entry, [field]: err } };
    });
  };
  const addExperience = () => {
    const newExperience: Experience = {
      id: Date.now().toString(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      current: false,
      location: '',
      description: ''
    };
    onChange([...data, newExperience]);
  };

  const updateExperience = (id: string, field: keyof Experience, value: string | boolean) => {
    onChange(
      data.map(exp => 
        exp.id === id ? { ...exp, [field]: value } : exp
      )
    );
    if (typeof value === 'string' && errors[id] && errors[id]![field as keyof Experience]) {
      setErrors(prev => ({ ...prev, [id]: { ...prev[id], [field]: '' } }));
    }
  };

  const removeExperience = (id: string) => {
    onChange(data.filter(exp => exp.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Work Experience</h3>
        <Button onClick={addExperience} size="sm" className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Experience
        </Button>
      </div>

      {data.map((experience) => (
        <Card key={experience.id}>
          <CardHeader className="pb-3">
            <div className="flex justify-between items-center">
              <CardTitle className="text-base">Experience Entry</CardTitle>
              <Button
                onClick={() => removeExperience(experience.id)}
                variant="destructive"
                size="sm"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Company *</Label>
                <Input
                  value={experience.company}
                  onChange={(e) => updateExperience(experience.id, 'company', e.target.value)}
                  onBlur={(e) => validateExperience(experience.id, 'company', e.target.value)}
                  placeholder="Tech Corp Inc."
                  className={`${errors[experience.id]?.company ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
                />
                {errors[experience.id]?.company && <p className="text-xs text-red-600 mt-1">{errors[experience.id]!.company}</p>}
              </div>
              <div>
                <Label>Position *</Label>
                <Input
                  value={experience.position}
                  onChange={(e) => updateExperience(experience.id, 'position', e.target.value)}
                  onBlur={(e) => validateExperience(experience.id, 'position', e.target.value)}
                  placeholder="Software Engineer"
                  className={`${errors[experience.id]?.position ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
                />
                {errors[experience.id]?.position && <p className="text-xs text-red-600 mt-1">{errors[experience.id]!.position}</p>}
              </div>
            </div>

            <div>
              <Label>Location</Label>
              <Input
                value={experience.location}
                onChange={(e) => updateExperience(experience.id, 'location', e.target.value)}
                placeholder="San Francisco, CA"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Start Date</Label>
                <Input
                  type="month"
                  value={experience.startDate}
                  onChange={(e) => updateExperience(experience.id, 'startDate', e.target.value)}
                />
              </div>
              <div>
                <Label>End Date</Label>
                <Input
                  type="month"
                  value={experience.endDate}
                  onChange={(e) => updateExperience(experience.id, 'endDate', e.target.value)}
                  disabled={experience.current}
                />
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id={`current-${experience.id}`}
                checked={experience.current}
                onCheckedChange={(checked) => updateExperience(experience.id, 'current', !!checked)}
              />
              <Label htmlFor={`current-${experience.id}`}>Currently working here</Label>
            </div>

            <div>
              <Label>Job Description *</Label>
              <Textarea
                value={experience.description}
                onChange={(e) => updateExperience(experience.id, 'description', e.target.value)}
                placeholder="• Developed and maintained web applications using React and Node.js&#10;• Collaborated with cross-functional teams to deliver high-quality software&#10;• Improved application performance by 30% through code optimization"
                rows={5}
              />
            </div>
          </CardContent>
        </Card>
      ))}

      {data.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          No work experience entries yet. Click "Add Experience" to get started.
        </div>
      )}
    </div>
  );
};

export default ExperienceForm;
