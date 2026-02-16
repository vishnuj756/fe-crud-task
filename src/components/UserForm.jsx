import React, { useState, useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import userFields from '../schema/userSchema';

export default function UserForm({ initialValues = {}, onSubmit, onCancel }) {
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});

  useEffect(() => setValues({ ...initialValues }), [initialValues]);

  const validate = () => {
    const e = {};

    userFields.forEach((f) => {
      const v = (values[f?.name] || '').toString().trim();
      if (f?.required && !v) {
        e[f?.name] = 'Required';
        return;
      }

      // Field-specific validation
      if (f?.name === 'phone' && v) {
        if (!/^\d{10}$/.test(v)) e[f?.name] = 'Phone must be 10 digits';
        return;
      }

      if (f?.name === 'email' && v) {
        const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRe.test(v)) e[f?.name] = 'Invalid email address';
        return;
      }

      if (!e[f?.name] && f?.pattern) {
        const re = new RegExp(f?.pattern);
        if (v && !re.test(v)) e[f?.name] = 'Invalid format';
      }
    });

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (name, val) => {
    let newVal = val;
    if (name === 'phone') {
      // allow only digits and limit to 10
      newVal = String(val).replace(/\D/g, '').slice(0, 10);
    }

    setValues((s) => ({ ...s, [name]: newVal }));

    // clear validation for this field only
    setErrors((prev) => {
      if (!prev || !prev[name]) return prev || {};
      const copy = { ...prev };
      delete copy[name];
      return copy;
    });
  };

  const submit = (ev) => {
    ev?.preventDefault();
    if (!validate()) return;

    onSubmit(values);
  };

  return (
    <Form onSubmit={submit} className="mb-3">
      <div className="row">
        {userFields?.map((f) => (
          <div className="col-md-6 mb-2" key={f?.name}>
            <Form.Group>
              <Form.Label>{f?.label}</Form.Label>
              <Form.Control
                type={f?.type}
                placeholder={f?.placeholder || ''}
                value={values[f?.name] ?? ''}
                onChange={(e) => handleChange(f?.name, e.target.value)}
                {...(f?.name === 'phone' ? { inputMode: 'numeric', maxLength: 10 } : {})}
              />
              {errors[f?.name] && <div className="text-danger small">{errors[f?.name]}</div>}
            </Form.Group>
          </div>
        ))}
      </div>
      <div className="d-flex gap-2">
        <Button variant="primary" type="submit">Save</Button>
        {onCancel && <Button variant="secondary" onClick={onCancel}>Cancel</Button>}
      </div>
    </Form>
  );
}
