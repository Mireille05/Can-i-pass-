import { useEffect } from 'react';

const BASE_TITLE = 'Can I Pass?';

export function useDocumentTitle(pageTitle?: string): void {
  useEffect(() => {
    document.title = pageTitle
      ? `${pageTitle} | ${BASE_TITLE}`
      : `${BASE_TITLE} | Feeder Road Passability System — Rwanda`;
  }, [pageTitle]);
}
