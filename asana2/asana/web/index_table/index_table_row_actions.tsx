import { HStack } from "asana/web/ui/stack/h_stack";
import { pureComponent } from "luna/web/framework/pure_component";
import React, { useCallback } from "react";
export type IndexTableRowActionsProps = {};
export const IndexTableRowActions: React.FC<React.PropsWithChildren<IndexTableRowActionsProps>> = pureComponent(({ children }): React.ReactElement => {
    return (<HStack className="IndexTableRowActions" align="center" gap="spacing-8" justify="end" onClick={useCallback((event: React.MouseEvent) => {
            event.preventDefault();
        }, [])}>
                {children}
            </HStack>);
});
IndexTableRowActions.displayName = "IndexTableRowActions";
