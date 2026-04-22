import { useMemo } from "react";

export function useMergeRefs(...refs) {
  return useMemo(() => {
    if (refs.every((ref) => ref == null)) return null;
    return (node) => {
      for (const ref of refs) {
        if (typeof ref === "function") ref(node);
        else if (ref != null) ref.current = node;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, refs);
}
