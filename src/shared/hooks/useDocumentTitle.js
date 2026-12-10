import { useEffect } from 'react';

const SITE_NAME = 'Cesar Muñoz Ocampo';

const useDocumentTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE_NAME}` : `${SITE_NAME} · Desarrollo, arquitectura de software e IA`;
  }, [title]);
};

export default useDocumentTitle;
