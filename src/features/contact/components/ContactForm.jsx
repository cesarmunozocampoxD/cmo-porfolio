import { useState, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import {
  TextField,
  Button,
  MenuItem,
  CircularProgress,
  Snackbar,
  Alert,
  Box,
  FormControl,
  FormHelperText,
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import profile from '../../../shared/constants/profile';
import ReCaptcha from './ReCaptcha';

const SUBJECTS = [
  { value: 'general', label: 'Consulta general' },
  { value: 'consulting', label: 'Solicitud de consultoría' },
  { value: 'ai', label: 'Soluciones de IA para mi negocio' },
  { value: 'hiring', label: 'Oportunidad laboral' },
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID  || '';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';
const EMAILJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY  || '';
const RECAPTCHA_SITE_KEY  = import.meta.env.VITE_RECAPTCHA_SITE_KEY  || '';

const EMAILJS_ENABLED = Boolean(EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY);
// The captcha only protects the EmailJS send; the mailto fallback goes through the visitor's own mail client.
const CAPTCHA_ENABLED = EMAILJS_ENABLED && Boolean(RECAPTCHA_SITE_KEY);

const CAPTCHA_REQUIRED    = 'Confirma que no eres un robot.';
const CAPTCHA_UNAVAILABLE = 'No se pudo cargar la verificación anti-spam. Revisa tu conexión y recarga la página, o escríbeme por LinkedIn.';

const initialForm   = { name: '', email: '', subject: 'general', message: '' };

const formFromParams = (params) => {
  const subject = params.get('asunto');
  const course = params.get('curso');
  return {
    ...initialForm,
    subject: SUBJECTS.some((s) => s.value === subject) ? subject : initialForm.subject,
    message: course ? `Hola, César. Me interesa el curso «${course}».` : '',
  };
};

const initialErrors = { name: '', email: '', message: '', captcha: '' };

const ContactForm = () => {
  const [params] = useSearchParams();
  const [form,     setForm]     = useState(() => formFromParams(params));
  const [errors,   setErrors]   = useState(initialErrors);
  const [loading,  setLoading]  = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, severity: 'success', message: '' });
  const [captchaToken, setCaptchaToken] = useState('');
  const formRef = useRef(null);
  const captchaRef = useRef(null);

  const validate = () => {
    const next = { ...initialErrors };
    let valid = true;
    if (!form.name.trim()) {
      next.name = 'El nombre es obligatorio.'; valid = false;
    }
    if (!form.email.trim()) {
      next.email = 'El correo electrónico es obligatorio.'; valid = false;
    } else if (!EMAIL_REGEX.test(form.email)) {
      next.email = 'Ingresa una dirección de correo válida.'; valid = false;
    }
    if (!form.message.trim()) {
      next.message = 'El mensaje es obligatorio.'; valid = false;
    } else if (form.message.trim().length < 10) {
      next.message = 'El mensaje debe tener al menos 10 caracteres.'; valid = false;
    }
    if (CAPTCHA_ENABLED && !captchaToken) {
      // Keeps the "could not load" error: asking to tick a widget that never rendered would mislead.
      next.captcha = errors.captcha || CAPTCHA_REQUIRED; valid = false;
    }
    setErrors(next);
    return valid;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleCaptchaChange = (token) => {
    setCaptchaToken(token);
    setErrors((prev) => (prev.captcha ? { ...prev, captcha: '' } : prev));
  };

  const handleCaptchaError = () => {
    setCaptchaToken('');
    setErrors((prev) => ({ ...prev, captcha: CAPTCHA_UNAVAILABLE }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (EMAILJS_ENABLED) {
      setLoading(true);
      try {
        await emailjs.sendForm(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          formRef.current,
          { publicKey: EMAILJS_PUBLIC_KEY },
        );
        setSnackbar({ open: true, severity: 'success', message: 'Mensaje enviado. Me pondré en contacto contigo pronto.' });
        setForm(initialForm);
        setErrors(initialErrors);
      } catch (error) {
        console.error(
          `EmailJS no pudo enviar el mensaje. Estado: ${error?.status ?? 'desconocido'}. Detalle: ${error?.text ?? 'sin detalle'}`,
        );
        setSnackbar({ open: true, severity: 'error', message: 'No fue posible enviar el mensaje. Intenta de nuevo en unos minutos o escríbeme por LinkedIn.' });
      } finally {
        setLoading(false);
        captchaRef.current?.reset();
      }
    } else {
      const subjectLabel = SUBJECTS.find((s) => s.value === form.subject)?.label || form.subject;
      const mailtoUrl = `mailto:${profile.contact.email}?subject=${encodeURIComponent(subjectLabel)}&body=${encodeURIComponent(`Nombre: ${form.name}\nCorreo electrónico: ${form.email}\n\n${form.message}`)}`;
      window.location.href = mailtoUrl;
    }
  };

  return (
    <Box component="form" ref={formRef} onSubmit={handleSubmit} noValidate sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
      <TextField
        fullWidth
        label="Nombre"
        name="name"
        value={form.name}
        onChange={handleChange}
        error={Boolean(errors.name)}
        helperText={errors.name}
        slotProps={{ htmlInput: { maxLength: 100 } }}
      />
      <TextField
        fullWidth
        label="Correo electrónico"
        name="email"
        type="email"
        value={form.email}
        onChange={handleChange}
        error={Boolean(errors.email)}
        helperText={errors.email}
        slotProps={{ htmlInput: { maxLength: 200 } }}
      />
      <TextField
        fullWidth
        select
        label="Asunto"
        name="subject"
        value={form.subject}
        onChange={handleChange}
      >
        {SUBJECTS.map((option) => (
          <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>
        ))}
      </TextField>
      <TextField
        fullWidth
        multiline
        rows={5}
        label="Mensaje"
        name="message"
        value={form.message}
        onChange={handleChange}
        error={Boolean(errors.message)}
        helperText={errors.message}
        slotProps={{ htmlInput: { maxLength: 2000 } }}
      />
      {CAPTCHA_ENABLED && (
        <FormControl error={Boolean(errors.captcha)}>
          <ReCaptcha
            ref={captchaRef}
            siteKey={RECAPTCHA_SITE_KEY}
            onChange={handleCaptchaChange}
            onError={handleCaptchaError}
          />
          {errors.captcha && <FormHelperText role="alert">{errors.captcha}</FormHelperText>}
        </FormControl>
      )}
      <Button
        type="submit"
        variant="contained"
        size="large"
        fullWidth
        disabled={loading}
        endIcon={loading ? <CircularProgress size={18} color="inherit" /> : <SendIcon />}
        sx={{ py: 1.5 }}
      >
        {loading ? 'Enviando\u2026' : 'Enviar mensaje'}
      </Button>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ContactForm;
