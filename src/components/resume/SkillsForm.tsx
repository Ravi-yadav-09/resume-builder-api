
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Trash2, X } from 'lucide-react';
import { Skill } from '@/types/resume';

interface SkillsFormProps {
  data: Skill[];
  onChange: (data: Skill[]) => void;
}

const SkillsForm: React.FC<SkillsFormProps> = ({ data, onChange }) => {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateCategory = (id: string, value: string) => {
    setErrors(prev => ({ ...prev, [id]: value.trim() ? '' : 'Category name is required' }));
  };
  const addSkillCategory = () => {
    const newSkill: Skill = {
      id: Date.now().toString(),
      category: '',
      skills: []
    };
    onChange([...data, newSkill]);
  };

  const updateSkillCategory = (id: string, field: keyof Skill, value: string | string[]) => {
    onChange(
      data.map(skill => 
        skill.id === id ? { ...skill, [field]: value } : skill
      )
    );
    if (typeof value === 'string' && errors[id]) setErrors(prev => ({ ...prev, [id]: '' }));
  };

  const removeSkillCategory = (id: string) => {
    onChange(data.filter(skill => skill.id !== id));
  };

  const addSkillToCategory = (categoryId: string, skillName: string) => {
    const category = data.find(s => s.id === categoryId);
    if (category && skillName.trim() && !category.skills.includes(skillName.trim())) {
      updateSkillCategory(categoryId, 'skills', [...category.skills, skillName.trim()]);
    }
  };

  const removeSkillFromCategory = (categoryId: string, skillToRemove: string) => {
    const category = data.find(s => s.id === categoryId);
    if (category) {
      updateSkillCategory(categoryId, 'skills', category.skills.filter(skill => skill !== skillToRemove));
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Skills</h3>
        <Button onClick={addSkillCategory} size="sm" className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Skill Category
        </Button>
      </div>

      {data.map((skillCategory) => (
        <Card key={skillCategory.id}>
          <CardHeader className="pb-3">
            <div className="flex justify-between items-center">
              <CardTitle className="text-base">Skill Category</CardTitle>
              <Button
                onClick={() => removeSkillCategory(skillCategory.id)}
                variant="destructive"
                size="sm"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Category Name *</Label>
              <Input
                value={skillCategory.category}
                onChange={(e) => updateSkillCategory(skillCategory.id, 'category', e.target.value)}
                onBlur={(e) => validateCategory(skillCategory.id, e.target.value)}
                placeholder="Programming Languages, Frameworks, Tools, etc."
                className={`${errors[skillCategory.id] ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
              />
              {errors[skillCategory.id] && <p className="text-xs text-red-600 mt-1">{errors[skillCategory.id]}</p>}
            </div>

            <div>
              <Label>Skills</Label>
              <div className="space-y-2">
                <div className="flex flex-wrap gap-2 mb-2">
                  {skillCategory.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary rounded-md text-sm"
                    >
                      {skill}
                      <button
                        onClick={() => removeSkillFromCategory(skillCategory.id, skill)}
                        className="hover:bg-primary/20 rounded-full p-0.5"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
                <Input
                  placeholder="Add skill (press Enter)"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addSkillToCategory(skillCategory.id, e.currentTarget.value);
                      e.currentTarget.value = '';
                    }
                  }}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

      {data.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          No skill categories yet. Click "Add Skill Category" to get started.
        </div>
      )}
    </div>
  );
};

export default SkillsForm;
