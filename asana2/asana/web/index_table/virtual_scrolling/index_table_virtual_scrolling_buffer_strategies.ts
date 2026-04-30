import type Immutable from "immutable";
export type IndexTableVirtualScrollingVerticalBufferStrategy = (attrs: {
    firstIndex: number;
    lastIndex: number;
    scrollTop: number;
    clientHeight: number;
    rowHeight: number;
}) => {
    firstIndex: number;
    lastIndex: number;
};
export type IndexTableVirtualScrollingHorizontalBufferStrategy = (attrs: {
    firstIndex: number;
    lastIndex: number;
    scrollLeft: number;
    clientWidth: number;
    columnWidths: Immutable.List<number>;
}) => {
    firstIndex: number;
    lastIndex: number;
};
export const noVerticalBufferStrategy: IndexTableVirtualScrollingVerticalBufferStrategy = ({ firstIndex, lastIndex, }) => {
    return { firstIndex, lastIndex };
};
export const noHorizontalBufferStrategy: IndexTableVirtualScrollingHorizontalBufferStrategy = ({ firstIndex, lastIndex, }) => {
    return { firstIndex, lastIndex };
};
export const extraHalfScreenVerticalBufferStrategy: IndexTableVirtualScrollingVerticalBufferStrategy = ({ firstIndex, lastIndex }) => {
    const visibleRowCount = lastIndex - firstIndex;
    return {
        firstIndex: firstIndex - visibleRowCount / 2,
        lastIndex: lastIndex + visibleRowCount / 2,
    };
};
export const extraScreenVerticalBufferStrategy: IndexTableVirtualScrollingVerticalBufferStrategy = ({ firstIndex, lastIndex }) => {
    const visibleRowCount = lastIndex - firstIndex;
    return {
        firstIndex: firstIndex - visibleRowCount,
        lastIndex: lastIndex + visibleRowCount,
    };
};
export const extraTwoScreensVerticalBufferStrategy: IndexTableVirtualScrollingVerticalBufferStrategy = ({ firstIndex, lastIndex }) => {
    const visibleRowCount = lastIndex - firstIndex;
    return {
        firstIndex: firstIndex - visibleRowCount * 2,
        lastIndex: lastIndex + visibleRowCount * 2,
    };
};
export const extraHalfScreenHorizontalBufferStrategy: IndexTableVirtualScrollingHorizontalBufferStrategy = ({ firstIndex, lastIndex }) => {
    const visibleColumnCount = lastIndex - firstIndex;
    return {
        firstIndex: firstIndex - visibleColumnCount / 2,
        lastIndex: lastIndex + visibleColumnCount / 2,
    };
};
export const extraColumnHorizontalBufferStrategy: IndexTableVirtualScrollingHorizontalBufferStrategy = ({ firstIndex, lastIndex }) => {
    return {
        firstIndex: firstIndex - 1,
        lastIndex: lastIndex + 1,
    };
};
