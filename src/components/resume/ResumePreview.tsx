
import React from 'react';
import { ResumeData } from '@/types/resume';
import { Mail, Phone, MapPin, Globe, Linkedin, Calendar, Briefcase, FileText } from 'lucide-react';

interface ResumePreviewProps {
  data: ResumeData;
  template?: 'modern' | 'classic';
}

const ResumePreview: React.FC<ResumePreviewProps> = ({ data, template = 'modern' }) => {
  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const accent = template === 'classic' ? 'border-slate-400 text-slate-900' : 'border-blue-600 text-gray-900';

  if (template === 'classic') {
    return (
      <div id="resume-preview" className="bg-white text-slate-900 p-8 max-w-4xl mx-auto min-h-[800px] bg-gray-50" style={{ fontFamily: 'Georgia, serif' }}>
        <div className="grid grid-cols-[240px,1fr] gap-6">
          <aside className="bg-white p-4 rounded-md shadow-sm border" style={{ borderColor: 'hsl(var(--sidebar-border))' }}>
            <div className="text-2xl font-bold mb-2" style={{ color: 'hsl(var(--primary-foreground))' }}>{data.personalInfo.fullName || 'Your Name'}</div>
            <div className="text-sm text-slate-600 mb-4">{data.personalInfo.summary}</div>

            <div className="mb-4">
              <h4 className="text-xs font-semibold uppercase text-slate-500 mb-2">Contact</h4>
              <div className="text-sm text-slate-700 space-y-2">
                {data.personalInfo.email && <div className="flex items-center gap-2"><Mail className="w-4 h-4 text-slate-500" /> {data.personalInfo.email}</div>}
                {data.personalInfo.phone && <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-slate-500" /> {data.personalInfo.phone}</div>}
                {data.personalInfo.location && <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-slate-500" /> {data.personalInfo.location}</div>}
                {data.personalInfo.website && <div className="flex items-center gap-2"><Globe className="w-4 h-4 text-slate-500" /> {data.personalInfo.website}</div>}
                {data.personalInfo.linkedin && <div className="flex items-center gap-2"><Linkedin className="w-4 h-4 text-slate-500" /> {data.personalInfo.linkedin}</div>}
              </div>
            </div>

            {data.skills.length > 0 && (
              <div>
                <h4 className="text-xs font-semibold uppercase text-slate-500 mb-2">Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {data.skills.flatMap(s => s.skills).map((skill, i) => (
                    <span key={i} className="px-2 py-1 bg-slate-100 text-slate-700 text-xs rounded-md">{skill}</span>
                  ))}
                </div>
              </div>
            )}
          </aside>

          <main style={{ fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI"' }}>
            {/* Experience */}
            {data.experience.length > 0 && (
              <div className="mb-6">
                <h2 className="text-xl font-bold text-slate-900 mb-3">Professional Experience</h2>
                {data.experience.map(exp => (
                  <div key={exp.id} className="mb-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="text-lg font-semibold">{exp.position}</h3>
                        <div className="text-sm text-slate-600">{exp.company}</div>
                      </div>
                      <div className="text-sm text-slate-500">{formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}</div>
                    </div>
                    <p className="text-slate-700 mt-2 whitespace-pre-line">{exp.description}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Projects */}
            {data.projects.length > 0 && (
              <div className="mb-6">
                <h2 className="text-xl font-bold text-slate-900 mb-3">Projects</h2>
                {data.projects.map(project => (
                  <div key={project.id} className="mb-4">
                    <h3 className="font-semibold">{project.name}</h3>
                    <p className="text-slate-700">{project.description}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Education */}
            {data.education.length > 0 && (
              <div className="mb-6">
                <h2 className="text-xl font-bold text-slate-900 mb-3">Education</h2>
                {data.education.map(edu => (
                  <div key={edu.id} className="mb-3">
                    <div className="flex justify-between">
                      <div>
                        <div className="font-semibold">{edu.degree} — {edu.field}</div>
                        <div className="text-sm text-slate-600">{edu.institution}</div>
                      </div>
                      <div className="text-sm text-slate-500">{formatDate(edu.startDate)} - {formatDate(edu.endDate)}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    );
  }

  // modern fallback
  return (
    <div id="resume-preview" className={`bg-white text-gray-900 p-8 max-w-4xl mx-auto min-h-[800px] ${template === 'classic' ? 'bg-gray-50' : ''}`} style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      {/* Header */}
      <div className={`border-b-2 ${template === 'classic' ? 'border-slate-400' : ''} pb-6 mb-8`} style={template === 'classic' ? {} : { borderColor: 'hsl(var(--primary))' }}>
        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          {data.personalInfo.fullName || 'Your Name'}
        </h1>
        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
          {data.personalInfo.email && (
              <div className="flex items-center gap-1">
              <Mail className="w-4 h-4" style={{ color: 'hsl(var(--primary))' }} />
              <span>{data.personalInfo.email}</span>
            </div>
          )}
          {data.personalInfo.phone && (
            <div className="flex items-center gap-1">
              <Phone className="w-4 h-4 text-blue-600" />
              <span>{data.personalInfo.phone}</span>
            </div>
          )}
          {data.personalInfo.location && (
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4 text-blue-600" />
              <span>{data.personalInfo.location}</span>
            </div>
          )}
          {data.personalInfo.website && (
            <div className="flex items-center gap-1">
              <Globe className="w-4 h-4 text-blue-600" />
              <span>{data.personalInfo.website}</span>
            </div>
          )}
          {data.personalInfo.linkedin && (
            <div className="flex items-center gap-1">
              <Linkedin className="w-4 h-4 text-blue-600" />
              <span>{data.personalInfo.linkedin}</span>
            </div>
          )}
        </div>
      </div>

      {/* Summary */}
      {data.personalInfo.summary && (
        <div className="mb-8">
            <h2 className="text-xl font-bold mb-3 uppercase tracking-wide" style={{ color: 'hsl(var(--primary))' }}>
            Professional Summary
          </h2>
          <p className="text-gray-700 leading-relaxed text-justify">
            {data.personalInfo.summary}
          </p>
        </div>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4 uppercase tracking-wide" style={{ color: 'hsl(var(--primary))' }}>
            Professional Experience
          </h2>
          {data.experience.map((exp) => (
            <div key={exp.id} className="mb-6 border-l-2 border-gray-200 pl-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{exp.position}</h3>
                  <p className="font-semibold" style={{ color: 'hsl(var(--primary))' }}>{exp.company}</p>
                </div>
                <div className="text-right text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}</span>
                  </div>
                  <p className="flex items-center gap-1 mt-1">
                    <MapPin className="w-3 h-3" />
                    {exp.location}
                  </p>
                </div>
              </div>
              <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                {exp.description}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Projects */}
      {data.projects.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4 uppercase tracking-wide" style={{ color: 'hsl(var(--primary))' }}>
            Projects
          </h2>
          {data.projects.map((project) => (
            <div key={project.id} className="mb-6 border-l-2 border-gray-200 pl-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-gray-900">{project.name}</h3>
                <div className="flex items-center gap-1 text-sm text-gray-600">
                  <Calendar className="w-3 h-3" />
                  <span>
                    {formatDate(project.startDate)} {project.endDate && `- ${formatDate(project.endDate)}`}
                  </span>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed mb-2">{project.description}</p>
              {project.technologies.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-2">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 text-xs rounded-md font-medium"
                      style={{ backgroundColor: 'hsl(var(--primary) / 0.12)', color: 'hsl(var(--primary))' }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
              <div className="flex gap-4 text-sm text-blue-600">
                {project.url && <span>🔗 {project.url}</span>}
                {project.github && <span>📱 {project.github}</span>}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-bold text-blue-600 mb-4 uppercase tracking-wide">
            Education
          </h2>
          {data.education.map((edu) => (
            <div key={edu.id} className="mb-4 border-l-2 border-gray-200 pl-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    {edu.degree} in {edu.field}
                  </h3>
                  <p className="text-blue-600 font-semibold">{edu.institution}</p>
                </div>
                <div className="text-right text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{formatDate(edu.startDate)} - {formatDate(edu.endDate)}</span>
                  </div>
                  {edu.gpa && <p className="mt-1">GPA: {edu.gpa}</p>}
                </div>
              </div>
              {edu.description && (
                <p className="text-gray-700 leading-relaxed">{edu.description}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {data.skills.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-bold text-blue-600 mb-4 uppercase tracking-wide">
            Skills
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.skills.map((skillCategory) => (
              <div key={skillCategory.id} className="border-l-2 border-gray-200 pl-4">
                <h3 className="font-bold text-gray-900 mb-2">{skillCategory.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skillCategory.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-100 text-gray-700 text-sm rounded-md"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty state */}
      {!data.personalInfo.fullName && (
        <div className="text-center py-12 text-gray-500">
          <p className="text-lg">Start building your resume by filling out the form sections.</p>
          <p className="text-sm mt-2">Your resume preview will appear here as you add information.</p>
        </div>
      )}
    </div>
  );
};

export default ResumePreview;
