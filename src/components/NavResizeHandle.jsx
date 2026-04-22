import { useEffect, useRef, useState } from 'react';

export default function NavResizeHandle({ currentWidth, minWidth, maxWidth, onResize }) {
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const startXRef = useRef(0);
  const startWidthRef = useRef(currentWidth);

  useEffect(() => {
    if (!dragging) return;
    function onMove(e) {
      const delta = e.clientX - startXRef.current;
      const next = Math.min(maxWidth, Math.max(minWidth, startWidthRef.current + delta));
      onResize(next);
    }
    function onUp() {
      setDragging(false);
      document.body.style.userSelect = '';
      document.body.style.cursor = '';
    }
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
    };
  }, [dragging, minWidth, maxWidth, onResize]);

  function onMouseDown(e) {
    e.preventDefault();
    startXRef.current = e.clientX;
    startWidthRef.current = currentWidth;
    setDragging(true);
    document.body.style.userSelect = 'none';
    document.body.style.cursor = 'col-resize';
  }

  const active = hovered || dragging;

  return (
    <div
      role="separator"
      aria-orientation="vertical"
      aria-label="Resize navigation"
      onMouseDown={onMouseDown}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'absolute',
        top: 0, bottom: 0, right: 0,
        width: 4,
        cursor: 'col-resize',
        zIndex: 1,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0, bottom: 0, right: 0,
          width: active ? 2 : 1,
          background: active ? 'var(--color-border-active)' : 'var(--color-border)',
          transition: 'width 120ms, background-color 120ms',
        }}
      />
    </div>
  );
}
