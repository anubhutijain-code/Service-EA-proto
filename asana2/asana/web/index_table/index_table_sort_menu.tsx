import type { Sort, SortDirection } from "asana/web/index_table/index_table_constants";
import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { LunaUiEventWithLocation } from "asana/web/services/logging/logging_service";
import { useBreakpointValue } from "asana/web/ui/breakpoint/use_breakpoint_value";
import { SubtleIconButton } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import { SubtleButton } from "asana/web/ui/buttons/subtle_button";
import { Select } from "asana/web/ui/forms/selects/select/select";
import { SingleSelectItem } from "asana/web/ui/forms/selects/select_item/single_select_item";
import { Align, SelectAnchor } from "asana/web/ui/forms/selects/util/select_anchor";
import { SortMiniIcon } from "asana/web/ui/icons/sort_mini_icon";
import type React from "react";
export type SortConfig<ColumnKey extends string, SortKey extends string> = {
    columnKey: ColumnKey;
    direction: SortDirection;
    label: (services: UiServiceSet) => string;
    sortKey: SortKey;
}[];
export const getSortKey = <ColumnKey extends string, SortKey extends string>({ sortConfig, defaultSortKey, currentSort, }: {
    sortConfig: SortConfig<ColumnKey, SortKey>;
    defaultSortKey: SortKey;
    currentSort: Sort<ColumnKey> | null;
}): SortKey => {
    return (sortConfig.find(s => s.columnKey === currentSort?.columnKey && s.direction === currentSort?.direction)?.sortKey ?? defaultSortKey);
};
interface IndexTableSortMenuProps<ColumnKey extends string, SortKey extends string> {
    sortConfig: SortConfig<ColumnKey, SortKey>;
    currentSort: Sort<ColumnKey> | null;
    onSort: (sort: Sort<ColumnKey>) => void;
    services: UiServiceSet;
    logEvent: LunaUiEventWithLocation;
}
export const IndexTableSortMenu = <ColumnKey extends string, SortKey extends string>({ sortConfig, currentSort, onSort, services, logEvent, }: IndexTableSortMenuProps<ColumnKey, SortKey>): React.ReactElement => {
    const { tx } = services.localization;
    const breakpoint = useBreakpointValue<"mobile" | "tablet" | "desktop">({
        mobile: "mobile",
        tablet: "tablet",
        desktop: "desktop",
    });
    const getLongLabel = (): string => {
        const sortTypeLabel = sortConfig
            .find(sort => sort.columnKey === currentSort?.columnKey &&
            sort.direction === currentSort?.direction)
            ?.label(services);
        if (!sortTypeLabel) {
            return tx("Sort [verb]");
        }
        return tx("Sort: {sort}", {
            sort: sortTypeLabel,
        });
    };
    const getShortLabel = () => tx("Sort [verb]");
    const getSortLabel = () => {
        switch (breakpoint) {
            case "mobile":
                return getLongLabel();
            case "tablet":
                return getShortLabel();
            case "desktop":
                return getLongLabel();
            default:
                const exhaustiveCheck: never = breakpoint;
                return exhaustiveCheck;
        }
    };
    return (<SelectAnchor renderButton={buttonProps => breakpoint === "mobile" ? (<SubtleIconButton {...buttonProps} services={services} icon={<SortMiniIcon />} onClick={event => {
                services.logger.buildAndLogUserActionEvent({
                    ...logEvent,
                    action: "MenuOpened",
                    subAction: "SortMenu",
                });
                buttonProps.onClick(event);
            }} size="medium" aria-label={getLongLabel()}/>) : (<SubtleButton {...buttonProps} services={services} icon={<SortMiniIcon />} onClick={event => {
                services.logger.buildAndLogUserActionEvent({
                    ...logEvent,
                    action: "MenuOpened",
                    subAction: "SortMenu",
                });
                buttonProps.onClick(event);
            }} size="medium">
                        {getSortLabel()}
                    </SubtleButton>)} layerAlign={Align.End} renderSelect={selectProps => (<Select services={services} {...selectProps} selectionType="single">
                    {sortConfig.map(sort => (<SingleSelectItem key={sort.sortKey} onItemSelect={() => onSort({
                    columnKey: sort.columnKey,
                    direction: sort.direction,
                })} services={services} isSelected={currentSort?.columnKey === sort.columnKey &&
                    currentSort.direction === sort.direction}>
                            {sort.label(services)}
                        </SingleSelectItem>))}
                </Select>)} services={services}/>);
};
