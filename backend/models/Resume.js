// MySQL Resume model functions
class ResumeModel {
  constructor(db) {
    this.db = db;
  }

  // Get all resumes
  getAll() {
    return new Promise((resolve, reject) => {
      this.db.query('SELECT * FROM resumes ORDER BY created_at DESC', (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });
  }

  // Get resume by ID
  getById(id) {
    return new Promise((resolve, reject) => {
      this.db.query('SELECT * FROM resumes WHERE id = ?', [id], (err, results) => {
        if (err) reject(err);
        else resolve(results[0]);
      });
    });
  }

  // Create new resume
  create(resumeData) {
    return new Promise((resolve, reject) => {
      const { personalInfo, education, experience, projects, skills } = resumeData;
      this.db.query(
        'INSERT INTO resumes (personal_info, education, experience, projects, skills) VALUES (?, ?, ?, ?, ?)',
        [JSON.stringify(personalInfo), JSON.stringify(education), JSON.stringify(experience), JSON.stringify(projects), JSON.stringify(skills)],
        (err, result) => {
          if (err) reject(err);
          else resolve({ id: result.insertId, ...resumeData });
        }
      );
    });
  }

  // Update resume
  update(id, resumeData) {
    return new Promise((resolve, reject) => {
      const { personalInfo, education, experience, projects, skills } = resumeData;
      this.db.query(
        'UPDATE resumes SET personal_info = ?, education = ?, experience = ?, projects = ?, skills = ? WHERE id = ?',
        [JSON.stringify(personalInfo), JSON.stringify(education), JSON.stringify(experience), JSON.stringify(projects), JSON.stringify(skills), id],
        (err, result) => {
          if (err) reject(err);
          else resolve({ id, ...resumeData });
        }
      );
    });
  }

  // Delete resume
  delete(id) {
    return new Promise((resolve, reject) => {
      this.db.query('DELETE FROM resumes WHERE id = ?', [id], (err, result) => {
        if (err) reject(err);
        else resolve(result.affectedRows > 0);
      });
    });
  }
}

module.exports = ResumeModel;