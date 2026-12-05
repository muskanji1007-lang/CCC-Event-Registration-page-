export const BRANCHES = [
  'CSE',
  'CSE(AIML)',
  'CSE(DS)',
  'CSIT',
  'CS',
  'CS(Hindi)',
  'AIML',
  'IT',
  'ECE',
  'EN',
  'Mechanical',
  'Civil',
];

export const GENDERS = ['Male', 'Female'];

export const RESIDENCES = ['Hosteller', 'Day Scholar'];

export const STUDENT_NUMBER_REGEX = /^(?:24|25)\d{5,6}$/;
export const PHONE_REGEX = /^[6-9]\d{9}$/;
export const NAME_REGEX = /^[A-Za-z\s]+$/;

export function createEmptyParticipant(isLeader = true) {
  return {
    fullName: '',
    studentNumber: '',
    collegeEmail: '',
    phone: '',
    branch: '',
    gender: '',
    residence: '',
    isLeader,
    emailVerified: false,
  };
}

export function validateFullName(value) {
  const trimmed = (value || '').trim();
  if (!trimmed) {
    return 'Participant name is required.';
  }
  if (trimmed.length < 2 || trimmed.length > 100) {
    return 'Participant name must be between 2 and 100 characters.';
  }
  if (!NAME_REGEX.test(trimmed)) {
    return 'Participant name should contain letters and spaces only.';
  }
  return '';
}

export function validateStudentNumber(value) {
  const trimmed = (value || '').trim();
  if (!trimmed) {
    return 'Student number is required.';
  }
  if (!/^\d+$/.test(trimmed)) {
    return 'Student number must contain digits only.';
  }
  if (!trimmed.startsWith('24') && !trimmed.startsWith('25')) {
    return 'Student number must start with 24 or 25.';
  }
  if (!STUDENT_NUMBER_REGEX.test(trimmed)) {
    return 'Student number must start with 24 or 25 and be 7 or 8 digits.';
  }
  return '';
}

export function validatePhone(value) {
  const trimmed = (value || '').trim();
  if (!trimmed) {
    return 'Phone number is required.';
  }
  if (!PHONE_REGEX.test(trimmed)) {
    return 'Please enter a valid 10-digit Indian mobile number.';
  }
  return '';
}

export function validateBranch(value) {
  if (!value || !BRANCHES.includes(value)) {
    return 'Please select a valid branch.';
  }
  return '';
}

export function validateGender(value) {
  if (!value || !GENDERS.includes(value)) {
    return 'Please select a valid gender option.';
  }
  return '';
}

export function validateResidence(value) {
  if (!value || !RESIDENCES.includes(value)) {
    return 'Residence must be either "Hosteller" or "Day Scholar".';
  }
  return '';
}

export function validateTeamName(value) {
  const trimmed = (value || '').trim();
  if (!trimmed || trimmed.length < 2 || trimmed.length > 50) {
    return 'Team name is required (2–50 characters).';
  }
  return '';
}

export function validateParticipant(participant) {
  const errors = {};
  const fullNameErr = validateFullName(participant.fullName);
  const studentNumberErr = validateStudentNumber(participant.studentNumber);
  const phoneErr = validatePhone(participant.phone);
  const branchErr = validateBranch(participant.branch);
  const genderErr = validateGender(participant.gender);
  const residenceErr = validateResidence(participant.residence);

  if (fullNameErr) errors.fullName = fullNameErr;
  if (studentNumberErr) errors.studentNumber = studentNumberErr;
  if (phoneErr) errors.phone = phoneErr;
  if (branchErr) errors.branch = branchErr;
  if (genderErr) errors.gender = genderErr;
  if (residenceErr) errors.residence = residenceErr;

  return errors;
}

export function validateRegistrationForm({ registrationType, teamName, leader, teammate }) {
  const result = {
    teamName: validateTeamName(teamName),
    leader: validateParticipant(leader),
    teammate: registrationType === 'team' ? validateParticipant(teammate) : {},
  };

  if (
    registrationType === 'team' &&
    !result.leader.studentNumber &&
    !result.teammate.studentNumber &&
    leader.studentNumber.trim() === teammate.studentNumber.trim()
  ) {
    result.teammate.studentNumber = 'Teammate student number must be different from Team Leader.';
  }

  const hasErrors =
    Boolean(result.teamName) ||
    Object.keys(result.leader).length > 0 ||
    Object.keys(result.teammate).length > 0;

  return { hasErrors, errors: result };
}
