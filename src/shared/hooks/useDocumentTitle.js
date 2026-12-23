import { useEffect } from 'react';
import { SITE_NAME } from '../constants/site';

const useDocumentTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE_NAME}` : `${SITE_NAME} · Desarrollo, arquitectura de software e IA`;
  }, [title]);
};

export default useDocumentTitle;
