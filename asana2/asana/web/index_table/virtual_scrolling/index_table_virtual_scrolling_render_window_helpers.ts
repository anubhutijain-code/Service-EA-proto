import type { IndexTableVirtualScrollingHorizontalBufferStrategy, IndexTableVirtualScrollingVerticalBufferStrategy, } from "asana/web/index_table/virtual_scrolling/index_table_virtual_scrolling_buffer_strategies";
const sanitizeRenderWindow = ({ firstIndex, lastIndex, itemCount, }: {
    firstIndex: number;
    lastIndex: number;
    itemCount: number;
}) => {
    const lastIndexNotOverlapping = lastIndex >= firstIndex ? lastIndex : firstIndex;
    return {
        firstIndex: Math.min(itemCount, Math.max(0, Math.floor(firstIndex))) as number,
        lastIndex: Math.min(itemCount, Math.ceil(lastIndexNotOverlapping)) as number,
    };
};
export const expandAndSanitizeHorizontalColumnRange = ({ firstColumnIndex, lastColumnIndex, columnCount, clientWidth, columnWidths, scrollLeft, horizontalBufferStrategy, }: {
    firstColumnIndex: number;
    lastColumnIndex: number;
    columnCount: number;
    clientWidth: number;
    columnWidths: Immutable.List<number>;
    scrollLeft: number;
    horizontalBufferStrategy: IndexTableVirtualScrollingHorizontalBufferStrategy;
}): {
    firstColumnIndex: number;
    lastColumnIndex: number;
} => {
    const expandedSanitizedRange = sanitizeRenderWindow({
        ...horizontalBufferStrategy({
            ...sanitizeRenderWindow({
                firstIndex: firstColumnIndex ?? 0,
                lastIndex: lastColumnIndex ?? columnCount - 1,
                itemCount: columnCount,
            }),
            clientWidth,
            columnWidths,
            scrollLeft,
        }),
        itemCount: columnCount,
    });
    return {
        firstColumnIndex: expandedSanitizedRange.firstIndex,
        lastColumnIndex: expandedSanitizedRange.lastIndex,
    };
};
export const computeRowRenderWindow = ({ scrollTop, firstRowOffset, rowHeight, rowCount, clientHeight, verticalBufferStrategy, }: {
    scrollTop: number;
    firstRowOffset: number;
    rowHeight: number;
    rowCount: number;
    clientHeight: number;
    verticalBufferStrategy: IndexTableVirtualScrollingVerticalBufferStrategy;
}): {
    firstRowIndex: number;
    lastRowIndex: number;
} => {
    const firstIndex = (scrollTop - firstRowOffset) / rowHeight;
    const lastIndex = firstIndex + clientHeight / rowHeight;
    const expandedSanitizedRange = sanitizeRenderWindow({
        ...verticalBufferStrategy({
            ...sanitizeRenderWindow({ firstIndex, lastIndex, itemCount: rowCount }),
            scrollTop,
            clientHeight,
            rowHeight,
        }),
        itemCount: rowCount,
    });
    return {
        firstRowIndex: expandedSanitizedRange.firstIndex,
        lastRowIndex: expandedSanitizedRange.lastIndex,
    };
};
