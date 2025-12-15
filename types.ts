export interface BiodataState {
  // Personal Details
  fullName: string;
  gender: 'Male' | 'Female' | '';
  dob: string;
  age: string;
  height: string;
  weight: string;
  bloodGroup: string;
  religion: string;
  caste: string;
  subCaste: string;
  maritalStatus: 'Never Married' | 'Divorced' | 'Widowed' | 'Awaiting Divorce' | '';
  photoUrl: string | null;

  // Family Details
  fatherName: string;
  fatherOccupation: string;
  motherName: string;
  motherOccupation: string;
  brothers: string;
  sisters: string;
  familyType: 'Nuclear' | 'Joint' | '';
  familyValues: 'Traditional' | 'Moderate' | 'Liberal' | '';

  // Education & Career
  education: string;
  occupation: string;
  income: string;
  companyName: string;

  // Contact Details
  mobile: string;
  email: string;
  address: string;
  city: string;
  state: string;

  // Additional
  hobbies: string;
  expectations: string;
}

export const INITIAL_STATE: BiodataState = {
  fullName: '',
  gender: '',
  dob: '',
  age: '',
  height: '',
  weight: '',
  bloodGroup: '',
  religion: 'Hindu',
  caste: '',
  subCaste: '',
  maritalStatus: 'Never Married',
  photoUrl: null,

  fatherName: '',
  fatherOccupation: '',
  motherName: '',
  motherOccupation: '',
  brothers: '0',
  sisters: '0',
  familyType: 'Nuclear',
  familyValues: 'Moderate',

  education: '',
  occupation: '',
  income: '',
  companyName: '',

  mobile: '',
  email: '',
  address: '',
  city: '',
  state: '',

  hobbies: '',
  expectations: '',
};
