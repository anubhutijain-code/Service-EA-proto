import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import React from "react";
import ReactDOM from "react-dom";
export interface FindAnchorDOMNodeProps {
    services: UiServiceSet;
    render: ({ updateAnchorRef, anchorRef, }: {
        updateAnchorRef: () => void;
        anchorRef: React.MutableRefObject<HTMLElement | null>;
    }) => React.ReactNode;
}
export class FindAnchorDOMNode extends React.PureComponent<FindAnchorDOMNodeProps> {
    private _anchorRef: React.MutableRefObject<HTMLElement | null> = React.createRef();
    private _updateAnchorRef = () => {
        try {
            this._anchorRef.current = ReactDOM.findDOMNode(this) as HTMLElement;
        }
        catch (error) {
            if (error instanceof Error) {
                this.props.services.errorNotification.recordWarning("FindAnchorDOMNode attempted to use findDOMNode on an unmounted component", {
                    error,
                    extraMessages: [error.message],
                    assigneeTaskId: "1202843871597503",
                });
            }
        }
    };
    render(): React.ReactNode {
        return this.props.render({
            updateAnchorRef: this._updateAnchorRef,
            anchorRef: this._anchorRef,
        });
    }
}
