import test from 'node:test';
import assert from 'node:assert/strict';
import { validateApplication } from '../src/utils/validation.js';

test('requires company and role', () => {
  const result = validateApplication({ company: ' ', role: '' });
  assert.ok(result.errors.company);
  assert.ok(result.errors.role);
});

test('accepts a valid application and trims text', () => {
  const result = validateApplication({ company: '  Acme  ', role: ' Developer ', status: 'Applied' });
  assert.deepEqual(result.errors, {});
  assert.equal(result.value.company, 'Acme');
  assert.equal(result.value.role, 'Developer');
});

test('rejects an unsupported status', () => {
  const result = validateApplication({ company: 'Acme', role: 'Developer', status: 'Selected' });
  assert.ok(result.errors.status);
});
test('rejects an invalid contact email', () => {
  const result = validateApplication({
    company: 'Acme',
    role: 'Developer',
    contactEmail: 'invalid-email'
  });

  assert.ok(result.errors.contactEmail);
});