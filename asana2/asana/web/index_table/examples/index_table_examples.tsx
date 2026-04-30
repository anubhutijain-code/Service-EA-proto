import { IndexTable } from "asana/web/index_table/index_table";
import { SORT_DIRECTION, type ColumnDataType, type Sort, } from "asana/web/index_table/index_table_constants";
import { IndexTableLoadingCellContent } from "asana/web/index_table/index_table_loading_cell_content";
import { IndexTableRowActions } from "asana/web/index_table/index_table_row_actions";
import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SubtleButton } from "asana/web/ui/buttons/subtle_button";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import { useState } from "react";
examplesSuite({
    name: "IndexTable",
    category: "Index Table",
}, s => s.install(uiServiceSet), t => {
    interface SampleRule {
        name: string;
        description: string;
        createdBy: string;
        usedIn: string;
    }
    const useDummyMultiPaginatedProjection = <SortableColumnKey extends string>(services: UiServiceSet, sort: Sort<SortableColumnKey>, initialResults?: number) => {
        const [isLoading, setIsLoading] = useState(false);
        const [numResults, setNumResults] = useState(initialResults ?? 50);
        const generateRowData = (numRows: number): SampleRule[] => Array.from({ length: numRows }, (_, index) => ({
            name: `Rule ${index + 1}`,
            description: `Description ${index + 1}`,
            createdBy: `DomainUser ${index + 1}`,
            usedIn: `Project ${index + 1}`,
        }));
        const result = generateRowData(numResults).sort((a, b) => {
            if (a.hasOwnProperty(sort.columnKey) && b.hasOwnProperty(sort.columnKey)) {
                if (sort.direction === SORT_DIRECTION.ASC) {
                    return a[sort.columnKey as keyof SampleRule].localeCompare(b[sort.columnKey as keyof SampleRule]);
                }
                return b[sort.columnKey as keyof SampleRule].localeCompare(a[sort.columnKey as keyof SampleRule]);
            }
            return 0;
        });
        return {
            isLoading,
            loadMore: () => {
                setIsLoading(true);
                services.chronometer.timeout(() => {
                    setNumResults(currentNumResults => currentNumResults + 50);
                    setIsLoading(false);
                }, 1000);
            },
            canLoadMore: numResults < 300,
            result,
        };
    };
    example(`IndexTable`, () => {
        const sortableColumns = ["name", "createdBy", "usedIn", "lastUpdated"] as const;
        type SortableColumnKey = (typeof sortableColumns)[number];
        const [currentSort, setCurrentSort] = useState<Sort<SortableColumnKey>>({
            columnKey: "name",
            direction: SORT_DIRECTION.ASC,
        });
        const { isLoading, loadMore, canLoadMore, result } = useDummyMultiPaginatedProjection(t.services, currentSort);
        return (<IndexTable sortableColumns={sortableColumns} className="IndexTableExamples" services={t.services} rowData={result} currentSort={currentSort} stickyRightColumnCount={1} onSort={newSort => {
                setCurrentSort(newSort);
            }} onScrollToBottom={() => {
                if (canLoadMore && !isLoading) {
                    loadMore();
                }
            }} isLoading={isLoading} onRowClick={rowObject => {
                alert(`clicked on ${rowObject.name}`);
            }} columnsConfig={[
                { key: "name", label: "Name", fixedWidth: 200 },
                {
                    key: "description",
                    label: "Description",
                    minWidth: 240,
                },
                {
                    key: "createdBy",
                    label: "Created by",
                    fixedWidth: 200,
                },
                {
                    key: "usedIn",
                    label: "Used in",
                    fixedWidth: 200,
                },
                { key: "actions", label: "", fixedWidth: 96 },
            ]} renderLoadingCellContents={columnKey => {
                const columnDataType: ColumnDataType = (() => {
                    switch (columnKey) {
                        case "name":
                            return "text" as const;
                        case "description":
                            return "text" as const;
                        case "createdBy":
                            return "text" as const;
                        case "usedIn":
                            return "text" as const;
                        case "actions":
                            return "actions" as const;
                        default:
                            const exhaustiveCheck: never = columnKey;
                            return exhaustiveCheck;
                    }
                })();
                return (<IndexTableLoadingCellContent columnDataType={columnDataType} services={t.services}/>);
            }} renderCellContents={({ rowObject, columnKey }) => {
                switch (columnKey) {
                    case "name":
                        return rowObject.name;
                    case "description":
                        return rowObject.description;
                    case "createdBy":
                        return rowObject.createdBy;
                    case "usedIn":
                        return rowObject.usedIn;
                    case "actions":
                        return (<IndexTableRowActions>
                                        <SubtleButton onClick={() => {
                                alert("Action button clicked");
                            }} services={t.services}>
                                            Action
                                        </SubtleButton>
                                    </IndexTableRowActions>);
                    default:
                        const _exhaustiveCheck: never = columnKey;
                        throw new Error(`Unexpected column: ${_exhaustiveCheck}`);
                }
            }}/>);
    });
    example(`IndexTable with 36px row height`, () => {
        const sortableColumns = ["name", "createdBy", "usedIn", "lastUpdated"] as const;
        type SortableColumnKey = (typeof sortableColumns)[number];
        const [currentSort, setCurrentSort] = useState<Sort<SortableColumnKey>>({
            columnKey: "name",
            direction: SORT_DIRECTION.ASC,
        });
        const { isLoading, loadMore, canLoadMore, result } = useDummyMultiPaginatedProjection(t.services, currentSort);
        return (<IndexTable sortableColumns={sortableColumns} rowHeight={36} className="IndexTableExamples" services={t.services} rowData={result} currentSort={currentSort} stickyRightColumnCount={1} onSort={newSort => {
                setCurrentSort(newSort);
            }} onScrollToBottom={() => {
                if (canLoadMore && !isLoading) {
                    loadMore();
                }
            }} isLoading={isLoading} onRowClick={rowObject => {
                alert(`clicked on ${rowObject.name}`);
            }} columnsConfig={[
                { key: "name", label: "Name", fixedWidth: 200 },
                {
                    key: "description",
                    label: "Description",
                    minWidth: 240,
                },
                {
                    key: "createdBy",
                    label: "Created by",
                    fixedWidth: 200,
                },
                {
                    key: "usedIn",
                    label: "Used in",
                    fixedWidth: 200,
                },
                { key: "actions", label: "", fixedWidth: 96 },
            ]} renderLoadingCellContents={columnKey => {
                const columnDataType: ColumnDataType = (() => {
                    switch (columnKey) {
                        case "name":
                            return "text" as const;
                        case "description":
                            return "text" as const;
                        case "createdBy":
                            return "text" as const;
                        case "usedIn":
                            return "text" as const;
                        case "actions":
                            return "actions" as const;
                        default:
                            const exhaustiveCheck: never = columnKey;
                            return exhaustiveCheck;
                    }
                })();
                return (<IndexTableLoadingCellContent columnDataType={columnDataType} services={t.services}/>);
            }} renderCellContents={({ rowObject, columnKey }) => {
                switch (columnKey) {
                    case "name":
                        return rowObject.name;
                    case "description":
                        return rowObject.description;
                    case "createdBy":
                        return rowObject.createdBy;
                    case "usedIn":
                        return rowObject.usedIn;
                    case "actions":
                        return (<IndexTableRowActions>
                                        <SubtleButton size="small" onClick={() => {
                                alert("Action button clicked");
                            }} services={t.services}>
                                            Action
                                        </SubtleButton>
                                    </IndexTableRowActions>);
                    default:
                        const _exhaustiveCheck: never = columnKey;
                        throw new Error(`Unexpected column: ${_exhaustiveCheck}`);
                }
            }}/>);
    });
    example(`IndexTable with no row click`, () => {
        const sortableColumns = ["name", "createdBy", "usedIn", "lastUpdated"] as const;
        type SortableColumnKey = (typeof sortableColumns)[number];
        const [currentSort, setCurrentSort] = useState<Sort<SortableColumnKey>>({
            columnKey: "name",
            direction: SORT_DIRECTION.ASC,
        });
        const { isLoading, loadMore, canLoadMore, result } = useDummyMultiPaginatedProjection(t.services, currentSort);
        return (<IndexTable sortableColumns={sortableColumns} rowHeight={36} className="IndexTableExamples" services={t.services} rowData={result} currentSort={currentSort} stickyRightColumnCount={1} onSort={newSort => {
                setCurrentSort(newSort);
            }} onScrollToBottom={() => {
                if (canLoadMore && !isLoading) {
                    loadMore();
                }
            }} isLoading={isLoading} columnsConfig={[
                { key: "name", label: "Name", fixedWidth: 200 },
                {
                    key: "description",
                    label: "Description",
                    minWidth: 240,
                },
                {
                    key: "createdBy",
                    label: "Created by",
                    fixedWidth: 200,
                },
                {
                    key: "usedIn",
                    label: "Used in",
                    fixedWidth: 200,
                },
                { key: "actions", label: "", fixedWidth: 96 },
            ]} renderLoadingCellContents={columnKey => {
                const columnDataType: ColumnDataType = (() => {
                    switch (columnKey) {
                        case "name":
                            return "text" as const;
                        case "description":
                            return "text" as const;
                        case "createdBy":
                            return "text" as const;
                        case "usedIn":
                            return "text" as const;
                        case "actions":
                            return "actions" as const;
                        default:
                            const exhaustiveCheck: never = columnKey;
                            return exhaustiveCheck;
                    }
                })();
                return (<IndexTableLoadingCellContent columnDataType={columnDataType} services={t.services}/>);
            }} renderCellContents={({ rowObject, columnKey }) => {
                switch (columnKey) {
                    case "name":
                        return rowObject.name;
                    case "description":
                        return rowObject.description;
                    case "createdBy":
                        return rowObject.createdBy;
                    case "usedIn":
                        return rowObject.usedIn;
                    case "actions":
                        return (<IndexTableRowActions>
                                        <SubtleButton size="small" onClick={() => {
                                alert("Action button clicked");
                            }} services={t.services}>
                                            Action
                                        </SubtleButton>
                                    </IndexTableRowActions>);
                    default:
                        const _exhaustiveCheck: never = columnKey;
                        throw new Error(`Unexpected column: ${_exhaustiveCheck}`);
                }
            }}/>);
    });
    example(`IndexTable with 100000 rows and 200 columns`, () => {
        type LargeDatasetRow = Record<string, string>;
        const generateLargeDataset = (numRows: number): LargeDatasetRow[] => {
            const columnKeys = Array.from({ length: 200 }, (_, i) => `column_${i + 1}`);
            return Array.from({ length: numRows }, (_, rowIndex) => {
                const row: LargeDatasetRow = {};
                columnKeys.forEach((columnKey, colIndex) => {
                    row[columnKey] = `Row ${rowIndex + 1}, Col ${colIndex + 1}`;
                });
                return row;
            });
        };
        const sortableColumns = Array.from({ length: 10 }, (_, i) => `column_${i + 1}`);
        type SortableColumnKey = string;
        const [currentSort, setCurrentSort] = useState<Sort<SortableColumnKey> | null>(null);
        const [data] = useState(() => generateLargeDataset(100000));
        const sortedData = currentSort
            ? [...data].sort((a, b) => {
                const aValue = a[currentSort.columnKey] || "";
                const bValue = b[currentSort.columnKey] || "";
                if (currentSort.direction === SORT_DIRECTION.ASC) {
                    return aValue.localeCompare(bValue);
                }
                return bValue.localeCompare(aValue);
            })
            : data;
        const columnsConfig = Array.from({ length: 200 }, (_, i) => ({
            key: `column_${i + 1}`,
            label: `Column ${i + 1}`,
            fixedWidth: 120,
            columnDataType: "text" as const,
        }));
        return (<IndexTable sortableColumns={sortableColumns} className="IndexTableExamples" services={t.services} rowData={sortedData} currentSort={currentSort} onSort={newSort => {
                setCurrentSort(newSort);
            }} onScrollToBottom={() => {
            }} isLoading={false} onRowClick={rowObject => {
                alert(`Clicked on row with column_1: ${rowObject.column_1}`);
            }} columnsConfig={columnsConfig} renderCellContents={({ rowObject, columnKey }) => {
                return rowObject[columnKey] || "";
            }}/>);
    });
    example(`Loading`, () => {
        const sortableColumns = ["name", "createdBy", "usedIn", "lastUpdated"] as const;
        type SortableColumnKey = (typeof sortableColumns)[number];
        const [currentSort, setCurrentSort] = useState<Sort<SortableColumnKey>>({
            columnKey: "name",
            direction: SORT_DIRECTION.ASC,
        });
        const { result } = useDummyMultiPaginatedProjection(t.services, currentSort, 5);
        return (<IndexTable sortableColumns={sortableColumns} className="IndexTableExamples" services={t.services} rowData={result} currentSort={currentSort} onSort={newSort => {
                setCurrentSort(newSort);
            }} onScrollToBottom={() => { }} isLoading onRowClick={rowObject => {
                alert(`clicked on ${rowObject.name}`);
            }} columnsConfig={[
                { key: "name", label: "Name", fixedWidth: 200 },
                {
                    key: "description",
                    label: "Description",
                    minWidth: 240,
                },
                {
                    key: "createdBy",
                    label: "Created by",
                    fixedWidth: 200,
                },
                {
                    key: "usedIn",
                    label: "Used in",
                    fixedWidth: 200,
                },
            ]} renderLoadingCellContents={columnKey => {
                const columnDataType: ColumnDataType = (() => {
                    switch (columnKey) {
                        case "name":
                            return "text" as const;
                        case "description":
                            return "text" as const;
                        case "createdBy":
                            return "text" as const;
                        case "usedIn":
                            return "text" as const;
                        default:
                            const exhaustiveCheck: never = columnKey;
                            return exhaustiveCheck;
                    }
                })();
                return (<IndexTableLoadingCellContent columnDataType={columnDataType} services={t.services}/>);
            }} renderCellContents={({ rowObject, columnKey }) => {
                switch (columnKey) {
                    case "name":
                        return rowObject.name;
                    case "description":
                        return rowObject.description;
                    case "createdBy":
                        return rowObject.createdBy;
                    case "usedIn":
                        return rowObject.usedIn;
                    default:
                        const _exhaustiveCheck: never = columnKey;
                        throw new Error(`Unexpected column: ${_exhaustiveCheck}`);
                }
            }}/>);
    });
});
