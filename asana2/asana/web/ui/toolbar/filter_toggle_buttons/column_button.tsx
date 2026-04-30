import { CustomPropertyMiniIcon } from "asana/web/ui/icons/custom_property_mini_icon";
import { FilterTrain, type FilterTrainProps, } from "asana/web/ui/toolbar/filter_toggle_buttons/filter_train";
import { forwardRef } from "react";
export type ColumnButtonProps = Omit<FilterTrainProps, "icon" | "children"> & {
    countOrLabel: number | string;
};
export const ColumnButton: React.ForwardRefComponent<HTMLDivElement, ColumnButtonProps> = forwardRef<HTMLDivElement, ColumnButtonProps>(({ countOrLabel = 0, services, ...props }, ref) => {
    const { tx } = services.localization;
    let label = tx("Columns [noun]");
    if (typeof countOrLabel === "string") {
        label = tx("Column: {column}", { column: countOrLabel });
    }
    else if (countOrLabel > 0) {
        label = tx("Columns: {count}", { count: countOrLabel });
    }
    return (<FilterTrain {...props} ref={ref} icon={<CustomPropertyMiniIcon />} clearAriaLabel={tx("Clear columns")} services={services}>
                    {label}
                </FilterTrain>);
});
ColumnButton.displayName = "ColumnButton";
