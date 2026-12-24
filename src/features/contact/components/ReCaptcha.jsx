import { useEffect, useImperativeHandle, useRef, useState } from 'react';
import { Box, useTheme } from '@mui/material';

const ONLOAD_CALLBACK = '__recaptchaOnLoad';
const NORMAL_WIDGET_WIDTH = 304;
const NORMAL_WIDGET_HEIGHT = 78;

let apiPromise;

const loadApi = () => {
  apiPromise ??= new Promise((resolve, reject) => {
    window[ONLOAD_CALLBACK] = () => resolve(window.grecaptcha);
    const script = document.createElement('script');
    script.src = `https://www.google.com/recaptcha/api.js?onload=${ONLOAD_CALLBACK}&render=explicit&hl=es`;
    script.async = true;
    script.onerror = () => {
      script.remove();
      apiPromise = undefined;
      reject(new Error('No se pudo cargar reCAPTCHA.'));
    };
    document.head.appendChild(script);
  });
  return apiPromise;
};

const ReCaptcha = ({ ref, siteKey, onChange, onError }) => {
  const { palette } = useTheme();
  const wrapperRef = useRef(null);
  const widgetIdRef = useRef(null);
  const handlers = useRef({ onChange, onError });
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    handlers.current = { onChange, onError };
  });

  useImperativeHandle(ref, () => ({
    reset: () => {
      if (widgetIdRef.current === null) return;
      window.grecaptcha.reset(widgetIdRef.current);
      handlers.current.onChange('');
    },
  }), []);

  // The widget's theme and size are fixed once rendered, so a theme change renders a new one.
  useEffect(() => {
    const wrapper = wrapperRef.current;
    let cancelled = false;

    loadApi()
      .then((grecaptcha) => {
        if (cancelled) return;
        const container = document.createElement('div');
        wrapper.replaceChildren(container);
        widgetIdRef.current = grecaptcha.render(container, {
          sitekey: siteKey,
          theme: palette.mode,
          size: wrapper.clientWidth < NORMAL_WIDGET_WIDTH ? 'compact' : 'normal',
          callback: (token) => handlers.current.onChange(token),
          'expired-callback': () => handlers.current.onChange(''),
          'error-callback': () => handlers.current.onError(),
        });
        setLoadFailed(false);
        handlers.current.onChange('');
      })
      .catch(() => {
        if (cancelled) return;
        setLoadFailed(true);
        handlers.current.onError();
      });

    return () => {
      cancelled = true;
      widgetIdRef.current = null;
      wrapper.replaceChildren();
    };
  }, [siteKey, palette.mode]);

  return <Box ref={wrapperRef} sx={{ minHeight: loadFailed ? 0 : NORMAL_WIDGET_HEIGHT }} />;
};

export default ReCaptcha;
