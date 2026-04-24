import type { ColumnDataType } from "asana/web/index_table/index_table_constants";
import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { FacepilePlaceholder, FacepilePlaceholderSize, } from "asana/web/ui/avatar/facepile/facepile_placeholder";
import { HStack } from "asana/web/ui/stack/h_stack";
import React from "react";
interface IndexTableLoadingCellContentProps {
    columnDataType?: ColumnDataType;
    services: UiServiceSet;
}
export const IndexTableLoadingCellContent: React.FC<IndexTableLoadingCellContentProps> = ({ columnDataType = "text", }) => {
    switch (columnDataType) {
        case "shortText":
            return <div className="IndexTableLoadingCellContent-shortText"/>;
        case "text":
            return <div className="IndexTableLoadingCellContent-text"/>;
        case "facepile":
            return (<FacepilePlaceholder numUsers={4} size={FacepilePlaceholderSize.Small} className="IndexTableLoadingCellContent-facepile"/>);
        case "status":
        case "wgo":
            return <div className="IndexTableLoadingCellContent-pill"/>;
        case "options":
            return (<HStack gap="spacing-8">
                    <div className="IndexTableLoadingCellContent-pill"/>
                    <div className="IndexTableLoadingCellContent-pill"/>
                    <div className="IndexTableLoadingCellContent-pill"/>
                </HStack>);
        case "actions":
            return <div className="IndexTableLoadingCellContent-actions"/>;
        case "number":
            return <div className="IndexTableLoadingCellContent-number"/>;
        default:
            const exhaustiveCheck: never = columnDataType;
            return exhaustiveCheck;
    }
};
IndexTableLoadingCellContent.displayName = "IndexTableLoadingCellContent";
