export const STATUSES = ['Wishlist', 'Applied', 'Interview', 'Offer', 'Rejected'];

export function validateApplication(input) {
  const errors = {};
  const company = typeof input.company === 'string' ? input.company.trim() : '';
  const role = typeof input.role === 'string' ? input.role.trim() : '';
  if (!company) errors.company = 'Company name is required.';
  if (!role) errors.role = 'Job role is required.';
  if (input.status !== undefined && !STATUSES.includes(input.status)) {
    errors.status = `Status must be one of: ${STATUSES.join(', ')}.`;
  }
 if (input.contactEmail && !/^\S+@\S+\.\S+$/.test(input.contactEmail)) {
  errors.contactEmail = 'Enter a valid email address.';
}
  if (input.appliedDate && Number.isNaN(Date.parse(input.appliedDate))) errors.appliedDate = 'Enter a valid date.';
  return { errors, value: { ...input, company, role } };
}
