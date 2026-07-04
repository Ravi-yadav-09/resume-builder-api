
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Trash2, X } from 'lucide-react';
import { Project } from '@/types/resume';

interface ProjectsFormProps {
  data: Project[];
  onChange: (data: Project[]) => void;
}

const ProjectsForm: React.FC<ProjectsFormProps> = ({ data, onChange }) => {
  const [errors, setErrors] = useState<Record<string, Partial<Record<keyof Project, string>>>>({});

  const validateProject = (id: string, field: keyof Project, value: string) => {
    setErrors(prev => {
      const entry = prev[id] || {};
      let err = '';
      if ((field === 'name' || field === 'description') && !value.trim()) err = 'Required';
      return { ...prev, [id]: { ...entry, [field]: err } };
    });
  };
  const addProject = () => {
    const newProject: Project = {
      id: Date.now().toString(),
      name: '',
      description: '',
      technologies: [],
      startDate: '',
      endDate: '',
      url: '',
      github: ''
    };
    onChange([...data, newProject]);
  };

  const updateProject = (id: string, field: keyof Project, value: string | string[]) => {
    onChange(
      data.map(project => 
        project.id === id ? { ...project, [field]: value } : project
      )
    );
    if (typeof value === 'string' && errors[id] && errors[id]![field as keyof Project]) {
      setErrors(prev => ({ ...prev, [id]: { ...prev[id], [field]: '' } }));
    }
  };

  const removeProject = (id: string) => {
    onChange(data.filter(project => project.id !== id));
  };

  const addTechnology = (projectId: string, tech: string) => {
    const project = data.find(p => p.id === projectId);
    if (project && tech.trim() && !project.technologies.includes(tech.trim())) {
      updateProject(projectId, 'technologies', [...project.technologies, tech.trim()]);
    }
  };

  const removeTechnology = (projectId: string, techToRemove: string) => {
    const project = data.find(p => p.id === projectId);
    if (project) {
      updateProject(projectId, 'technologies', project.technologies.filter(tech => tech !== techToRemove));
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Projects</h3>
        <Button onClick={addProject} size="sm" className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Project
        </Button>
      </div>

      {data.map((project) => (
        <Card key={project.id}>
          <CardHeader className="pb-3">
            <div className="flex justify-between items-center">
              <CardTitle className="text-base">Project Entry</CardTitle>
              <Button
                onClick={() => removeProject(project.id)}
                variant="destructive"
                size="sm"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Project Name *</Label>
              <Input
                value={project.name}
                onChange={(e) => updateProject(project.id, 'name', e.target.value)}
                onBlur={(e) => validateProject(project.id, 'name', e.target.value)}
                placeholder="E-commerce Platform"
                className={`${errors[project.id]?.name ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
              />
              {errors[project.id]?.name && <p className="text-xs text-red-600 mt-1">{errors[project.id]!.name}</p>}
            </div>

            <div>
              <Label>Description *</Label>
              <Textarea
                value={project.description}
                onChange={(e) => updateProject(project.id, 'description', e.target.value)}
                onBlur={(e) => validateProject(project.id, 'description', e.target.value)}
                placeholder="Built a full-stack e-commerce platform with user authentication, payment processing, and inventory management..."
                rows={4}
                className={`${errors[project.id]?.description ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
              />
              {errors[project.id]?.description && <p className="text-xs text-red-600 mt-1">{errors[project.id]!.description}</p>}
            </div>

            <div>
              <Label>Technologies Used</Label>
              <div className="space-y-2">
                <div className="flex flex-wrap gap-2 mb-2">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary rounded-md text-sm"
                    >
                      {tech}
                      <button
                        onClick={() => removeTechnology(project.id, tech)}
                        className="hover:bg-primary/20 rounded-full p-0.5"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
                <Input
                  placeholder="Add technology (press Enter)"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addTechnology(project.id, e.currentTarget.value);
                      e.currentTarget.value = '';
                    }
                  }}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Start Date</Label>
                <Input
                  type="month"
                  value={project.startDate}
                  onChange={(e) => updateProject(project.id, 'startDate', e.target.value)}
                />
              </div>
              <div>
                <Label>End Date (Optional)</Label>
                <Input
                  type="month"
                  value={project.endDate || ''}
                  onChange={(e) => updateProject(project.id, 'endDate', e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Project URL (Optional)</Label>
                <Input
                  value={project.url || ''}
                  onChange={(e) => updateProject(project.id, 'url', e.target.value)}
                  placeholder="https://myproject.com"
                />
              </div>
              <div>
                <Label>GitHub URL (Optional)</Label>
                <Input
                  value={project.github || ''}
                  onChange={(e) => updateProject(project.id, 'github', e.target.value)}
                  placeholder="https://github.com/username/project"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

      {data.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          No projects yet. Click "Add Project" to get started.
        </div>
      )}
    </div>
  );
};

export default ProjectsForm;
