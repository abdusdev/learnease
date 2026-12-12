import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import usePageTitle from '../hooks/usePageTitle.js';
export default function RouteEffects() {
  const { pathname, search } = useLocation(); const title = usePageTitle();
  useEffect(() => { document.title = `${title} | LearnEase`; }, [title]);
  useEffect(() => { window.scrollTo(0, 0); }, [pathname, search]);
  return null;
}