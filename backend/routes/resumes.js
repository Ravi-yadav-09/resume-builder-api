const express = require('express');
const ResumeModel = require('../models/Resume');

module.exports = (db) => {
  const router = express.Router();
  const resumeModel = new ResumeModel(db);

  // Get all resumes
  router.get('/', async (req, res) => {
    try {
      const resumes = await resumeModel.getAll();
      // Parse JSON fields
      const parsedResumes = resumes.map(resume => ({
        ...resume,
        personalInfo: JSON.parse(resume.personal_info || '{}'),
        education: JSON.parse(resume.education || '[]'),
        experience: JSON.parse(resume.experience || '[]'),
        projects: JSON.parse(resume.projects || '[]'),
        skills: JSON.parse(resume.skills || '[]'),
      }));
      res.json(parsedResumes);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  });

  // Get single resume
  router.get('/:id', async (req, res) => {
    try {
      const resume = await resumeModel.getById(req.params.id);
      if (!resume) return res.status(404).json({ message: 'Resume not found' });

      // Parse JSON fields
      const parsedResume = {
        ...resume,
        personalInfo: JSON.parse(resume.personal_info || '{}'),
        education: JSON.parse(resume.education || '[]'),
        experience: JSON.parse(resume.experience || '[]'),
        projects: JSON.parse(resume.projects || '[]'),
        skills: JSON.parse(resume.skills || '[]'),
      };
      res.json(parsedResume);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  });

  // Create resume
  router.post('/', async (req, res) => {
    try {
      const newResume = await resumeModel.create(req.body);
      res.status(201).json(newResume);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  });

  // Update resume
  router.put('/:id', async (req, res) => {
    try {
      const resume = await resumeModel.update(req.params.id, req.body);
      if (!resume) return res.status(404).json({ message: 'Resume not found' });
      res.json(resume);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  });

  // Delete resume
  router.delete('/:id', async (req, res) => {
    try {
      const deleted = await resumeModel.delete(req.params.id);
      if (!deleted) return res.status(404).json({ message: 'Resume not found' });
      res.json({ message: 'Resume deleted' });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  });

  return router;
};