import type { IndexTableVirtualizedRowsState } from "asana/web/index_table/virtual_scrolling/state/index_table_virtualized_rows_state";
import { useIndexTableVirtualizedHeaderRow } from "asana/web/index_table/virtual_scrolling/use_index_table_virtualized_header_row";
import { useRowBase } from "asana/web/ui/grids/base/row_base";
import type { GridStateState } from "asana/web/ui/grids/state/grid_state";
import { HStack } from "asana/web/ui/stack/h_stack";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
interface IndexTableHeaderRowProps {
    className?: string;
    children: React.ReactNode;
    gridState: GridStateState;
    virtualizedRowsState?: IndexTableVirtualizedRowsState;
    canScrollUp: boolean;
}
export const IndexTableHeaderRow: React.FC<IndexTableHeaderRowProps> = pureComponent(({ className, children, gridState, virtualizedRowsState, canScrollUp }) => {
    const virtualizedHeaderProps = useIndexTableVirtualizedHeaderRow({ virtualizedRowsState });
    const rowBaseProps = useRowBase({ state: gridState });
    return (<HStack className={cx({ "IndexTableHeaderRow--canScrollUp": canScrollUp }, className, "IndexTableHeaderRow")} {...rowBaseProps} {...virtualizedHeaderProps}>
                {children}
            </HStack>);
});
IndexTableHeaderRow.displayName = "IndexTableHeaderRow";
