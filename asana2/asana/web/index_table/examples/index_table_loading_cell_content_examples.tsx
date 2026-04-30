import { IndexTable } from "asana/web/index_table/index_table";
import { ColumnDataTypes, type ColumnDataType } from "asana/web/index_table/index_table_constants";
import { IndexTableLoadingCellContent } from "asana/web/index_table/index_table_loading_cell_content";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "IndexTableLoadingCellContent",
    category: "Index Table",
}, s => s.install(uiServiceSet), t => {
    ColumnDataTypes.forEach(columnDataType => {
        example(`${columnDataType} IndexTableLoadingCellContent`, () => {
            return (<IndexTableLoadingCellContent columnDataType={columnDataType} services={t.services}/>);
        });
    });
    example(`Table with all column types`, () => {
        const getColumnWidth = (columnDataType: ColumnDataType) => {
            switch (columnDataType) {
                case "actions":
                case "number":
                    return 80;
                case "text":
                    return 200;
                case "facepile":
                case "status":
                case "wgo":
                case "shortText":
                    return 100;
                case "options":
                    return 400;
                default:
                    const exhaustiveCheck: never = columnDataType;
                    return exhaustiveCheck;
            }
        };
        const columnsConfig = ColumnDataTypes.map(columnDataType => ({
            key: columnDataType,
            label: columnDataType,
            fixedWidth: getColumnWidth(columnDataType),
            columnDataType,
        }));
        return (<IndexTable sortableColumns={[]} services={t.services} rowData={[]} currentSort={null} onSort={() => { }} onScrollToBottom={() => { }} isLoading columnsConfig={columnsConfig} renderCellContents={() => null}/>);
    });
});
