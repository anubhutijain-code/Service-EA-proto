import { IndexTableColumnHeaderCell } from "asana/web/index_table/index_table_column_header_cell";
import type { Sort } from "asana/web/index_table/index_table_constants";
import type { ColumnConfig } from "asana/web/index_table/index_table_constants";
import { IndexTableDataCell } from "asana/web/index_table/index_table_data_cell";
import { IndexTableDataRow } from "asana/web/index_table/index_table_data_row";
import { IndexTableHeaderRow } from "asana/web/index_table/index_table_header_row";
import { IndexTableLoadingCellContent } from "asana/web/index_table/index_table_loading_cell_content";
import { IndexTableRow } from "asana/web/index_table/index_table_row";
import { useIndexTableColumnWidths } from "asana/web/index_table/use_index_table_column_widths";
import { IndexTableVirtualizedCanvas } from "asana/web/index_table/virtual_scrolling/index_table_virtualized_canvas";
import { IndexTableVirtualizedColumns } from "asana/web/index_table/virtual_scrolling/index_table_virtualized_columns";
import { IndexTableVirtualizedRows } from "asana/web/index_table/virtual_scrolling/index_table_virtualized_rows";
import { useIndexTableVirtualScrolling } from "asana/web/index_table/virtual_scrolling/use_index_table_virtual_scrolling";
import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useBreakpointValue } from "asana/web/ui/breakpoint/use_breakpoint_value";
import { useGridBase } from "asana/web/ui/grids/base/grid_base";
import { ScrollToBottomListener } from "asana/web/ui/scrollable/scroll_to_bottom_listener";
import { cx } from "asana/web/ui/util/class_names";
import { useEventCallback } from "asana/web/ui/util/use_event_callback";
import React, { useCallback, useState, useTransition, type CSSProperties } from "react";
interface IndexTableProps<VisibleColumnKey extends string, SortableColumnKey extends string, RowObject> {
    className?: string;
    onScrollToBottom: () => void;
    isLoading: boolean;
    currentSort: Sort<SortableColumnKey> | null;
    onSort: (newSort: Sort<SortableColumnKey & VisibleColumnKey>) => void;
    sortableColumns: readonly SortableColumnKey[];
    rowData: RowObject[];
    columnsConfig: ColumnConfig<VisibleColumnKey>[];
    renderLoadingCellContents?: (columnKey: VisibleColumnKey) => React.ReactNode;
    renderCellContents: (props: {
        rowObject: RowObject;
        rowNum: number;
        columnKey: VisibleColumnKey;
    }) => React.ReactNode;
    gutterWidth?: number;
    rowHeight?: 36 | 48;
    stickyRightColumnCount?: 0 | 1;
    onRowClick?: (rowObject: RowObject) => void;
    services: UiServiceSet;
}
export function IndexTable<VisibleColumnKey extends string, SortableColumnKey extends string, RowObject>({ onScrollToBottom, sortableColumns, currentSort, onSort, className, rowData, columnsConfig, gutterWidth = 24, rowHeight = 48, stickyRightColumnCount = 0, renderLoadingCellContents, renderCellContents, onRowClick, services, isLoading, }: IndexTableProps<VisibleColumnKey, SortableColumnKey, RowObject>): React.ReactElement {
    const { columnWidths, onCheckPosition: onCheckPositionForColumnWidths } = useIndexTableColumnWidths({ columnsConfig, gutterWidth });
    const [_, startTransition] = useTransition();
    const [canScrollUp, setCanScrollUp] = useState(false);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);
    const stickyLeftColumnCount = useBreakpointValue({
        mobile: 0,
        tablet: 1,
        desktop: 1,
    });
    const { onScroll, onCheckPosition: onCheckPositionForVirtualScrolling, gridState, canvasState, virtualizedRowsState, virtualizedColumnsState, } = useIndexTableVirtualScrolling({
        firstRowOffset: 36,
        rowCount: rowData.length,
        rowHeight,
        columnWidths,
        gutterWidth,
        stickyLeftColumnCount,
        stickyRightColumnCount,
        services,
    });
    const onCheckPosition = useCallback((target: HTMLElement) => {
        onCheckPositionForColumnWidths(target);
        onCheckPositionForVirtualScrolling(target);
        startTransition(() => {
            setCanScrollUp(target.scrollTop > 0);
            setCanScrollLeft(target.scrollLeft > 0);
            setCanScrollRight(target.scrollLeft + target.clientWidth < target.scrollWidth);
        });
    }, [onCheckPositionForColumnWidths, onCheckPositionForVirtualScrolling]);
    const gridBaseProps = useGridBase({ state: gridState });
    const renderGutter = useCallback((style: CSSProperties) => {
        return <div className="IndexTable-gutter" style={style}/>;
    }, []);
    const stableOnRowClick = useEventCallback((rowObject: RowObject) => onRowClick?.(rowObject), {
        services,
        name: "IndexTable.stableOnRowClick",
    });
    const stableOnRowClickOrUndefined = onRowClick && stableOnRowClick;
    return (<div className={cx({ "IndexTable--canScrollRight": canScrollRight }, className, "IndexTable")} {...gridBaseProps}>
            <ScrollToBottomListener className="IndexTable-scrollable" services={services} direction="both" onCheckPosition={onCheckPosition} onScroll={onScroll} onScrollToBottom={onScrollToBottom}>
                <IndexTableHeaderRow gridState={gridState} virtualizedRowsState={virtualizedRowsState} canScrollUp={canScrollUp}>
                    <IndexTableVirtualizedColumns columnsState={virtualizedColumnsState} renderGutter={renderGutter} renderCell={columnIndex => {
            const column = columnsConfig.at(columnIndex);
            if (column) {
                return (<IndexTableColumnHeaderCell key={column.key} sortableColumns={sortableColumns} columnKey={column.key} currentSort={currentSort} onSort={onSort} columnIndex={columnIndex} virtualizedColumnsState={virtualizedColumnsState}>
                                        {column.label}
                                    </IndexTableColumnHeaderCell>);
            }
            else {
                services.errorNotification.recordWarning("columnIndex out of bounds in IndexTable header row", {
                    metadata: {
                        columnIndex,
                        columns: columnsConfig.length,
                    },
                });
                return <></>;
            }
        }}/>
                </IndexTableHeaderRow>
                <IndexTableVirtualizedCanvas canvasState={canvasState}>
                    <IndexTableVirtualizedRows canvasState={canvasState} renderRow={React.useCallback(rowIndex => {
            const rowObject = rowData.at(rowIndex);
            if (rowObject) {
                return (<IndexTableDataRow key={rowIndex} onClick={stableOnRowClickOrUndefined} rowObject={rowObject} rowIndex={rowIndex} virtualizedColumnsState={virtualizedColumnsState} virtualizedRowsState={virtualizedRowsState} columnsConfig={columnsConfig} renderGutter={renderGutter} renderCellContents={renderCellContents} services={services}/>);
            }
            else {
                services.errorNotification.recordWarning("rowIndex out of bounds", {
                    metadata: {
                        rowIndex,
                        rowDataLength: rowData.length,
                    },
                });
                return <></>;
            }
        }, [
            columnsConfig,
            renderGutter,
            stableOnRowClickOrUndefined,
            renderCellContents,
            rowData,
            services,
            virtualizedColumnsState,
            virtualizedRowsState,
        ])}/>
                </IndexTableVirtualizedCanvas>
                {isLoading &&
            Array.from(Array(3)).map((__, rowIndex) => (<IndexTableRow key={rowIndex} virtualizedRowsState={virtualizedRowsState}>
                            <IndexTableVirtualizedColumns renderGutter={renderGutter} columnsState={virtualizedColumnsState} renderCell={columnIndex => {
                    const column = columnsConfig.at(columnIndex);
                    if (column) {
                        return (<IndexTableDataCell key={column.key} columnIndex={columnIndex} virtualizedColumnsState={virtualizedColumnsState}>
                                                {renderLoadingCellContents ? (renderLoadingCellContents(column.key)) : (<IndexTableLoadingCellContent columnDataType="text" services={services}/>)}
                                            </IndexTableDataCell>);
                    }
                    else {
                        services.errorNotification.recordWarning("columnIndex out of bounds in IndexTable loading placeholders", {
                            metadata: {
                                columnIndex,
                                columns: columnsConfig.length,
                            },
                        });
                        return <></>;
                    }
                }}/>
                        </IndexTableRow>))}
            </ScrollToBottomListener>
            {canScrollLeft && stickyLeftColumnCount > 0 ? (<div className="IndexTable-leftScrollSeam" style={{
                width: virtualizedColumnsState.getCellPositionAttributes(stickyLeftColumnCount).absoluteLeft,
            }}/>) : null}
        </div>);
}
