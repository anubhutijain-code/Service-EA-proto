import { useCompositeState } from "asana/web/ui/composite/composite_state";
import type { GridStateProps, GridStateState } from "asana/web/ui/grids/state/grid_state";
import { useMemo } from "react";
export interface VirtualizedGridStateProps extends GridStateProps {
    rows: number;
    columns: number;
}
export const useVirtualizedGridState = ({ services, rows, columns, ...options }: VirtualizedGridStateProps): GridStateState => {
    const state = useCompositeState({
        orientation: "both",
        ...options,
    });
    return useMemo(() => {
        return {
            ...state,
            rows,
            columns,
            services,
        };
    }, [columns, rows, services, state]);
};
