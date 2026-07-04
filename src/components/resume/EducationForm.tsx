
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Trash2 } from 'lucide-react';
import { Education } from '@/types/resume';

interface EducationFormProps {
  data: Education[];
  onChange: (data: Education[]) => void;
}

const EducationForm: React.FC<EducationFormProps> = ({ data, onChange }) => {
  const [errors, setErrors] = useState<Record<string, Partial<Record<keyof Education, string>>>>({});

  const validateEducation = (id: string, field: keyof Education, value: string) => {
    setErrors(prev => {
      const entry = prev[id] || {};
      let err = '';
      if ((field === 'institution' || field === 'degree' || field === 'field') && !value.trim()) err = 'Required';
      return { ...prev, [id]: { ...entry, [field]: err } };
    });
  };
  const addEducation = () => {
    const newEducation: Education = {
      id: Date.now().toString(),
      institution: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
      gpa: '',
      description: ''
    };
    onChange([...data, newEducation]);
  };

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    onChange(
      data.map(edu => 
        edu.id === id ? { ...edu, [field]: value } : edu
      )
    );
    // clear error when user types
    if (errors[id] && errors[id]![field]) {
      setErrors(prev => ({ ...prev, [id]: { ...prev[id], [field]: '' } }));
    }
  };

  const removeEducation = (id: string) => {
    onChange(data.filter(edu => edu.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Education</h3>
        <Button onClick={addEducation} size="sm" className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Education
        </Button>
      </div>

      {data.map((education) => (
        <Card key={education.id}>
          <CardHeader className="pb-3">
            <div className="flex justify-between items-center">
              <CardTitle className="text-base">Education Entry</CardTitle>
              <Button
                onClick={() => removeEducation(education.id)}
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
                <Label>Institution *</Label>
                <Input
                  value={education.institution}
                  onChange={(e) => updateEducation(education.id, 'institution', e.target.value)}
                  onBlur={(e) => validateEducation(education.id, 'institution', e.target.value)}
                  placeholder="University of Example"
                  className={`${errors[education.id]?.institution ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
                />
                {errors[education.id]?.institution && <p className="text-xs text-red-600 mt-1">{errors[education.id]!.institution}</p>}
              </div>
              <div>
                <Label>Degree *</Label>
                <Input
                  value={education.degree}
                  onChange={(e) => updateEducation(education.id, 'degree', e.target.value)}
                  onBlur={(e) => validateEducation(education.id, 'degree', e.target.value)}
                  placeholder="Bachelor of Science"
                  className={`${errors[education.id]?.degree ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
                />
                {errors[education.id]?.degree && <p className="text-xs text-red-600 mt-1">{errors[education.id]!.degree}</p>}
              </div>
            </div>

            <div>
              <Label>Field of Study *</Label>
              <Input
                value={education.field}
                onChange={(e) => updateEducation(education.id, 'field', e.target.value)}
                onBlur={(e) => validateEducation(education.id, 'field', e.target.value)}
                placeholder="Computer Science"
                className={`${errors[education.id]?.field ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
              />
              {errors[education.id]?.field && <p className="text-xs text-red-600 mt-1">{errors[education.id]!.field}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label>Start Date</Label>
                <Input
                  type="month"
                  value={education.startDate}
                  onChange={(e) => updateEducation(education.id, 'startDate', e.target.value)}
                />
              </div>
              <div>
                <Label>End Date</Label>
                <Input
                  type="month"
                  value={education.endDate}
                  onChange={(e) => updateEducation(education.id, 'endDate', e.target.value)}
                />
              </div>
              <div>
                <Label>GPA (Optional)</Label>
                <Input
                  value={education.gpa || ''}
                  onChange={(e) => updateEducation(education.id, 'gpa', e.target.value)}
                  placeholder="3.8"
                />
              </div>
            </div>

            <div>
              <Label>Description (Optional)</Label>
              <Textarea
                value={education.description || ''}
                onChange={(e) => updateEducation(education.id, 'description', e.target.value)}
                placeholder="Relevant coursework, achievements, honors..."
                rows={3}
              />
            </div>
          </CardContent>
        </Card>
      ))}

      {data.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          No education entries yet. Click "Add Education" to get started.
        </div>
      )}
    </div>
  );
};

export default EducationForm;
