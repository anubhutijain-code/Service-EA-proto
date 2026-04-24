import type { ColumnConfig, ColumnDataType } from "asana/web/index_table/index_table_constants";
import { IndexTablePreview } from "asana/web/index_table/preview/index_table_preview";
import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { TextInput } from "asana/web/ui/forms/text_input/text_input";
import { VStack } from "asana/web/ui/stack/v_stack";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import { useState } from "react";
examplesSuite({
    name: "IndexTablePreview",
}, s => s.install(uiServiceSet), t => {
    const COLUMN_KEYS = {
        NAME: "name",
        MEMBERS: "members",
        STATUS: "status",
        USED_IN: "usedIn",
        PROJECT_USAGE: "projectUsage",
        OPTIONS: "options",
        ACTIONS: "actions",
    } as const;
    type ColumnKey = (typeof COLUMN_KEYS)[keyof typeof COLUMN_KEYS];
    const getColumnsConfig = (services: UiServiceSet): ColumnConfig<ColumnKey>[] => {
        const { tx } = services.localization;
        return [
            {
                key: COLUMN_KEYS.NAME,
                label: tx("Name [noun]"),
                minWidth: 200,
            },
            {
                key: COLUMN_KEYS.MEMBERS,
                label: tx("Members [noun]"),
                fixedWidth: 200,
            },
            {
                key: COLUMN_KEYS.STATUS,
                label: tx("Status [noun]"),
                minWidth: 150,
            },
            {
                key: COLUMN_KEYS.USED_IN,
                label: tx("Used in"),
                minWidth: 200,
            },
            {
                key: COLUMN_KEYS.PROJECT_USAGE,
                label: tx("Project usage"),
                minWidth: 160,
            },
            {
                key: COLUMN_KEYS.OPTIONS,
                label: tx("Options [noun]"),
                minWidth: 600,
            },
            {
                key: COLUMN_KEYS.ACTIONS,
                label: "",
                fixedWidth: 100,
            },
        ];
    };
    const getColumnDataType = (columnKey: ColumnKey): ColumnDataType => {
        switch (columnKey) {
            case COLUMN_KEYS.NAME:
                return "text";
            case COLUMN_KEYS.MEMBERS:
                return "facepile";
            case COLUMN_KEYS.STATUS:
                return "status";
            case COLUMN_KEYS.USED_IN:
                return "wgo";
            case COLUMN_KEYS.PROJECT_USAGE:
                return "number";
            case COLUMN_KEYS.OPTIONS:
                return "options";
            case COLUMN_KEYS.ACTIONS:
                return "actions";
            default:
                const exhaustiveCheck: never = columnKey;
                return exhaustiveCheck;
        }
    };
    example("default", () => {
        const services = t.services;
        return (<div style={{ width: 1000, height: 1000 }}>
                    <IndexTablePreview columnsConfig={getColumnsConfig(services)} indexTableName="preview1" services={services} getPreviewType={getColumnDataType}/>
                </div>);
    });
    example("With a different name (thus a different random seed)", () => {
        const services = t.services;
        return (<div style={{ width: 1000, height: 1000 }}>
                    <IndexTablePreview columnsConfig={getColumnsConfig(services)} indexTableName="preview2" services={services} getPreviewType={getColumnDataType}/>
                </div>);
    });
    example("Generate your own index table preview with a custom seed", () => {
        const services = t.services;
        const [name, setName] = useState("");
        return (<VStack gap="spacing-16">
                    <TextInput value={name} onChange={e => setName(e.target.value)} placeholder="Enter random seed" services={services}/>
                    <div style={{ width: 1000, height: 1000 }}>
                        <IndexTablePreview columnsConfig={getColumnsConfig(services)} indexTableName={name} services={services} getPreviewType={getColumnDataType}/>
                    </div>
                </VStack>);
    });
});
