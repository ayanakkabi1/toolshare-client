import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { errorMessage } from '../services/presentation';

export function useLoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateField(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
    if (error) setError('');
  }

  function validateForm() {
    const next = {};
    const email = form.email.trim();
    if (!email) next.email = 'Veuillez saisir votre adresse e-mail.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Veuillez saisir une adresse e-mail valide.';
    if (!form.password) next.password = 'Veuillez saisir votre mot de passe.';
    setFieldErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    if (!validateForm()) return;
    setIsSubmitting(true);
    const redirect = sessionStorage.getItem('toolshare:redirect');
    try {
      const session = await login({ email: form.email.trim(), password: form.password });
      const next = redirect || session.destination || '/dashboard';
      sessionStorage.removeItem('toolshare:redirect');
      navigate(next, { replace: true });
    } catch (loginError) {
      setError(errorMessage(loginError));
    } finally {
      setIsSubmitting(false);
    }
  }

  return { user, form, showPassword, setShowPassword, fieldErrors, error, isSubmitting, updateField, handleSubmit };
}
