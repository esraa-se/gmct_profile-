export function normalizeDigits(value = '') {
  return String(value)
    .replace(/[٠-٩۰-۹]/g, (digit) => {
      const code = digit.charCodeAt(0);
      return String(code >= 0x06f0 ? code - 0x06f0 : code - 0x0660);
    })
    .trim();
}

export function isValidEmail(value = '') {
  const email = String(value).trim();
  if (!email || email.length > 254 || email.includes('..')) return false;
  return /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/.test(
    email,
  );
}

export function isValidPhone(value = '') {
  const phone = normalizeDigits(value);
  if (!/^\+?\d(?:[\d\s().-]*\d)?$/.test(phone)) return false;
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 8 || digits.length > 15) return false;
  if (/^(\d)\1+$/.test(digits)) return false;
  return true;
}

export function isValidEmailOrPhone(value = '') {
  return isValidEmail(value) || isValidPhone(value);
}

export function validateFullName(value = '', isEn = false) {
  const trimmed = String(value).trim();
  if (trimmed.length < 2) {
    return isEn
      ? 'Full name must be at least 2 characters.'
      : 'يرجى إدخال الاسم الكامل (حرفين على الأقل).';
  }
  if (trimmed.length > 25) {
    return isEn
      ? 'Full name must not exceed 25 characters.'
      : 'الاسم الكامل يجب ألا يتجاوز 25 حرفًا.';
  }
  if (!/^[\p{L}\s'.-]+$/u.test(trimmed)) {
    return isEn
      ? 'Name must contain letters only (no numbers or special symbols).'
      : 'يجب أن يحتوي الاسم على حروف فقط بدون أرقام أو رموز غير صالحة.';
  }
  if (/(.)\1{3,}/u.test(trimmed.replace(/\s+/g, ''))) {
    return isEn
      ? 'Please enter a valid real name.'
      : 'يرجى إدخال اسم حقيقي صحيح.';
  }
  const letterCount = (trimmed.match(/\p{L}/gu) || []).length;
  if (letterCount < 2) {
    return isEn
      ? 'Full name must contain at least 2 letters.'
      : 'يجب أن يحتوي الاسم الكامل على حرفين على الأقل.';
  }
  return '';
}

export function scrollAndFocusField(id) {
  if (!id) return;
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  el.focus({ preventScroll: true });
}
