const userFields = [
  { name: 'firstName', label: 'First Name', type: 'text', required: true },
  { name: 'lastName', label: 'Last Name', type: 'text', required: true },
  { name: 'phone', label: 'Phone Number', type: 'tel', required: true, pattern: '^\\d{3}-\\d{3}-\\d{4}$', placeholder: '123-456-7890' },
  { name: 'email', label: 'Email Address', type: 'email', required: true }
];

export default userFields;
