import { useEffect, useState } from 'react';

// Returns the id of the section currently under the header (scroll-spy).
export function useActiveSection(ids) {
  const [active, setActive] = useState('');

  useEffect(() => {
    const update = () => {
      const probe = (window.scrollY || 0) + 160;
      let current = '';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) current = id;
      }
      setActive(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [ids]);

  return active;
}
