import type { ColumnConfig } from "asana/web/index_table/index_table_constants";
import { IndexTableDataCell } from "asana/web/index_table/index_table_data_cell";
import { IndexTableRow } from "asana/web/index_table/index_table_row";
import { IndexTableRowHeaderCell } from "asana/web/index_table/index_table_row_header_cell";
import { IndexTableVirtualizedColumns } from "asana/web/index_table/virtual_scrolling/index_table_virtualized_columns";
import type { IndexTableVirtualizedColumnsState } from "asana/web/index_table/virtual_scrolling/state/index_table_virtualized_columns_state";
import type { IndexTableVirtualizedRowsState } from "asana/web/index_table/virtual_scrolling/state/index_table_virtualized_rows_state";
import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useEventCallback } from "asana/web/ui/util/use_event_callback";
import { pureComponent } from "luna/web/framework/pure_component";
import type React from "react";
import { useCallback, type CSSProperties, type ReactElement } from "react";
export interface IndexTableDataRowProps<VisibleColumnKey extends string, RowObject> {
    onClick?: (rowObject: RowObject) => void;
    rowObject: RowObject;
    rowIndex: number;
    virtualizedRowsState: IndexTableVirtualizedRowsState;
    virtualizedColumnsState: IndexTableVirtualizedColumnsState;
    columnsConfig: ColumnConfig<VisibleColumnKey>[];
    renderCellContents: (props: {
        rowObject: RowObject;
        rowNum: number;
        columnKey: VisibleColumnKey;
    }) => React.ReactNode;
    renderGutter: (style: CSSProperties) => ReactElement;
    services: UiServiceSet;
}
interface IndexTableDataRowFC extends React.FC<IndexTableDataRowProps<string, unknown>> {
    <VisibleColumnKey extends string, RowObject>(props: IndexTableDataRowProps<VisibleColumnKey, RowObject>): React.ReactElement | null;
}
export const IndexTableDataRow: IndexTableDataRowFC = pureComponent(<VisibleColumnKey extends string, RowObject>({ onClick, rowObject, rowIndex, virtualizedRowsState, virtualizedColumnsState, columnsConfig, renderGutter, renderCellContents, services, }: IndexTableDataRowProps<VisibleColumnKey, RowObject>) => {
    const renderCell = useCallback((columnIndex: number) => {
        const column = columnsConfig.at(columnIndex);
        if (column) {
            if (columnIndex === 0) {
                return (<IndexTableRowHeaderCell key={column.key} columnIndex={columnIndex} virtualizedColumnsState={virtualizedColumnsState}>
                                {renderCellContents({
                        rowObject,
                        rowNum: rowIndex,
                        columnKey: column.key,
                    })}
                            </IndexTableRowHeaderCell>);
            }
            return (<IndexTableDataCell key={column.key} rowIndex={rowIndex} columnIndex={columnIndex} virtualizedColumnsState={virtualizedColumnsState}>
                            {renderCellContents({
                    rowObject,
                    rowNum: rowIndex,
                    columnKey: column.key,
                })}
                        </IndexTableDataCell>);
        }
        else {
            services.errorNotification.recordWarning("columnIndex out of bounds in IndexTableDataRow", {
                metadata: {
                    columnIndex,
                    columns: columnsConfig.length,
                },
            });
            return <></>;
        }
    }, [
        columnsConfig,
        renderCellContents,
        rowIndex,
        rowObject,
        services.errorNotification,
        virtualizedColumnsState,
    ]);
    const stableOnRowClick = useEventCallback(() => onClick?.(rowObject), {
        services,
        name: "IndexTableDataRow.stableOnRowClick",
    });
    const stableOnRowClickOrUndefined = onClick && stableOnRowClick;
    return (<IndexTableRow key={rowIndex} onClick={stableOnRowClickOrUndefined} rowIndex={rowIndex} virtualizedRowsState={virtualizedRowsState}>
                <IndexTableVirtualizedColumns columnsState={virtualizedColumnsState} renderGutter={renderGutter} renderCell={renderCell}/>
            </IndexTableRow>);
});
IndexTableDataRow.displayName = "IndexTableDataRow";
