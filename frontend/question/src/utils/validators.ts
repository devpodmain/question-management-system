export function required(value:any) {
  return value !== undefined && value !== null && value !== '';
}

export function isValidRegNo(regNo:any) {
  return /^[0-9]{8,}$/.test(regNo);
}

export function isValidDOB(dob:any) {
  return /^\d{8}$/.test(dob);
} 