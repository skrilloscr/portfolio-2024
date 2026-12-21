import softwareCv from '../assets/cv/midhun-manoj-software-cv.pdf';

export const PERSON_NAME = 'Midhun Manoj';

// Change this one line when the studio gets its own name; it updates everywhere.
export const STUDIO_NAME = 'Midhun Manoj — Software Studio';

export const ROLE = 'Project Engineer';
export const EMPLOYER = 'an educational architecture firm';

export const EMAIL = 'midhunkmanoj99@gmail.com';

export const CONTACTS = {
  email: `mailto:${EMAIL}`,
  linkedin: 'https://www.linkedin.com/in/mi-dh-un/',
  // TODO(Midhun): replace with a UAE number when ready.
  whatsapp: 'https://api.whatsapp.com/send/?phone=%2B919539488577&text&type=phone_number&app_absent=0',
};

export const CV = {
  civil: null, // TODO(Midhun): add the civil CV PDF, then set SHOW_CIVIL_CV to true.
  studio: softwareCv, // TODO(Midhun): replace — current file is from January 2024.
};

export const SHOW_CIVIL_CV = false;
