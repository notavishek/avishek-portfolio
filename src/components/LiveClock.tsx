'use client';

import { useEffect, useState } from 'react';

export function LiveClock() {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const format = () => {
      const formatted = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Dhaka',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(new Date());
      setTime(`${formatted} BST`);
    };
    format();
    const id = setInterval(format, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="font-mono text-[11px] uppercase tracking-wider text-muted" aria-label="Local time in Chattogram, Bangladesh">
      {time || 'BST +06'}
    </span>
  );
}
