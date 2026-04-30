import type { IndexTableVirtualizedRowsState } from "asana/web/index_table/virtual_scrolling/state/index_table_virtualized_rows_state";
import { useIndexTableVirtualizedRow } from "asana/web/index_table/virtual_scrolling/use_index_table_virtualized_row";
import { HStack } from "asana/web/ui/stack/h_stack";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
interface IndexTableRowProps {
    className?: string;
    virtualizedRowsState: IndexTableVirtualizedRowsState;
    rowIndex?: number;
    onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
    children: React.ReactNode;
}
export const IndexTableRow: React.FC<IndexTableRowProps> = pureComponent(({ className, virtualizedRowsState, rowIndex, onClick, children }): React.ReactElement => {
    const virtualizedRowProps = useIndexTableVirtualizedRow({ rowIndex, virtualizedRowsState });
    const memoizedOnClick = React.useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        if (!e.defaultPrevented) {
            e.preventDefault();
            onClick?.(e);
        }
    }, [onClick]);
    return (<HStack className={cx("IndexTableRow", {
            "IndexTableRow--clickable": !!onClick,
        }, className)} onClick={memoizedOnClick} {...virtualizedRowProps}>
                {children}
            </HStack>);
});
IndexTableRow.displayName = "IndexTableRow";
