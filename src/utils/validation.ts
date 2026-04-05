// [A7] - Input Validation
export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validatePassword(password: string): ValidationResult {
  const errors: string[] = [];

  if (password.length < 8) {
    errors.push("Password minimal 8 karakter");
  }
  if (!/[A-Z]/.test(password)) {
    errors.push("Password harus mengandung minimal 1 huruf besar");
  }
  if (!/[a-z]/.test(password)) {
    errors.push("Password harus mengandung minimal 1 huruf kecil");
  }
  if (!/\d/.test(password)) {
    errors.push("Password harus mengandung minimal 1 angka");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

export function validateRegisterInput(input: {
  name: string;
  email: string;
  password: string;
}): ValidationResult {
  const errors: string[] = [];

  if (!input.name || input.name.trim().length < 2) {
    errors.push("Nama minimal 2 karakter");
  }

  if (!input.email || !validateEmail(input.email)) {
    errors.push("Format email tidak valid");
  }

  const passwordValidation = validatePassword(input.password);
  errors.push(...passwordValidation.errors);

  return {
    isValid: errors.length === 0,
    errors,
  };
}

export function validateLoginInput(input: {
  email: string;
  password: string;
}): ValidationResult {
  const errors: string[] = [];

  if (!input.email || !validateEmail(input.email)) {
    errors.push("Format email tidak valid");
  }

  if (!input.password || input.password.trim() === "") {
    errors.push("Password tidak boleh kosong");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}