import { useEffect, useState } from 'react';

export function useGridMetrics(containerRef) {
  const [metrics, setMetrics] = useState({ columns: 4, width: 1200 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const compute = (width) => {
      let columns = 4;
      if (width < 640) columns = 1;
      else if (width < 768) columns = 2;
      else if (width < 1024) columns = 3;
      setMetrics({ columns, width });
    };

    compute(el.clientWidth);

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        compute(entry.contentRect.width);
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [containerRef]);

  return metrics;
}

export default useGridMetrics;
