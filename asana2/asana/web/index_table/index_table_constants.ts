export const DEFAULT_CELL_WIDTH = 200;
export const SORT_DIRECTION = {
    ASC: "ASC",
    DESC: "DESC",
} as const;
export type SortDirection = (typeof SORT_DIRECTION)[keyof typeof SORT_DIRECTION];
export interface Sort<SortableColumnKey extends string> {
    columnKey: SortableColumnKey;
    direction: SortDirection;
}
export const INDEX_TABLE_DEFAULT_COLUMN_DATA_TYPE = "text";
export const ColumnDataTypes = [
    "shortText",
    "text",
    "facepile",
    "status",
    "wgo",
    "actions",
    "number",
    "options",
] as const;
export type ColumnDataType = (typeof ColumnDataTypes)[number];
export const StandardColumnWidths = {
    ObjectName: 280,
    Person: 200,
    Facepile: 160,
    RelativeTimestamp: 160,
    Actions: 40,
};
export type ColumnConfig<VisibleColumnKey extends string> = {
    key: VisibleColumnKey;
    label: React.ReactNode;
} & ({
    fixedWidth: number;
} | {
    minWidth: number;
});
