import { HStack } from "asana/web/ui/stack/h_stack";
import { InlineText } from "asana/web/ui/typography/inline_text";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
interface IndexTableDataCellPresentationProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    children: React.ReactNode;
    columnIndex: number;
    columnCount: number;
    stickyRightColumnCount: number;
}
export const IndexTableDataCellPresentation: React.ForwardRefComponent<HTMLDivElement, IndexTableDataCellPresentationProps> = pureComponent(React.forwardRef(({ className, children, columnIndex, columnCount, stickyRightColumnCount, ...otherDomProps }, ref) => {
    const isFirstColumn = columnIndex === 0;
    const isLastColumn = columnIndex === columnCount - 1;
    return (<HStack align="center" justify={isLastColumn && stickyRightColumnCount > 0 ? "end" : "start"} className={cx(className, {
            "IndexTableDataCellPresentation--firstColumn": isFirstColumn,
            "IndexTableDataCellPresentation--lastColumn": isLastColumn,
            "IndexTableDataCellPresentation--inStickyRightColumn": isLastColumn && stickyRightColumnCount > 0,
        }, "IndexTableDataCellPresentation")} ref={ref} {...otherDomProps}>
                    <InlineText color="default" size="medium" overflow="truncate">
                        {children}
                    </InlineText>
                </HStack>);
}));
IndexTableDataCellPresentation.displayName = "IndexTableDataCellPresentation";
