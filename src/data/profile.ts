// Contact details are optional. Leave a value empty and its link is hidden everywhere.
// Do not invent URLs: add them here once they exist.
export const profile = {
  name: 'Zeno Mateescu',
  role: 'Senior software engineer',
  location: 'Oslo, Norway',
  linkedin: '', // e.g. 'https://www.linkedin.com/in/your-profile'
  github: '', // e.g. 'https://github.com/your-user'
  email: '', // professional email address
  cv: '', // path or URL of the CV, e.g. `${import.meta.env.BASE_URL}Zeno-Mateescu-CV.pdf` (place the file in /public)
};
export const hasContact = Boolean(profile.linkedin || profile.github || profile.email || profile.cv);
