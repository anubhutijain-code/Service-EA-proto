import { type ServiceSet, servicesWithContextIdentifierExecutionContext, } from "asana/web/exception_handling/services_with_context_identifier_execution_context";
import type { ExecutionContextStackFrame } from "luna/web/error_reporting/execution_context_stack_frame";
import PureComponent, { getPureComponentOptions, pureComponent, } from "luna/web/framework/pure_component";
import React from "react";
import type { ProductFeature } from "tools/entities/code/typescript";
type ErrorBoundaryProps = {
    contextIdentifier: string;
    productFeature?: ProductFeature;
    children?: React.ReactNode;
    services: ServiceSet;
};
type ErrorWithExecutionContextStack = Error & {
    execution_context_stack?: {
        context_identifier: string;
        feature?: ProductFeature;
    }[];
    component_stack_trace?: string;
};
class FeatureRootErrorBoundary extends PureComponent<ErrorBoundaryProps, {}> {
    static readonly displayName = "FeatureRootErrorBoundary";
    componentDidMount(): void {
        this.props.services.errorNotification.reportExecutionContextActivity(this.props.contextIdentifier);
    }
    componentDidCatch(error: ErrorWithExecutionContextStack, info: React.ErrorInfo): void {
        if (error.execution_context_stack === undefined) {
            error.execution_context_stack = [];
        }
        error.execution_context_stack.unshift({
            context_identifier: this.props.contextIdentifier,
            feature: this.props.productFeature,
        });
        error.component_stack_trace = info.componentStack;
        throw error;
    }
    render(): React.ReactNode {
        return this.props.children;
    }
}
declare global {
    var _suppressClassComponentErrorBoundary: boolean | undefined;
}
export function withFeatureNameAsExecutionContext<Props extends {
    services: ServiceSet;
}, Component extends React.Component<Props>, ComponentConstructor extends {
    new (...args: any[]): Component;
} & {
    featureName?: string;
    displayName: string;
    productFeature?: ProductFeature;
}>(componentConstructor: ComponentConstructor): ComponentConstructor {
    if (globalThis._suppressClassComponentErrorBoundary) {
        return componentConstructor;
    }
    const contextIdentifier = componentConstructor.featureName ?? componentConstructor.displayName;
    const productFeature = componentConstructor.productFeature;
    class ClassFeatureRootErrorBoundary extends React.Component<Props & {
        forwardedRef: React.Ref<Component>;
    }> {
        static readonly displayName = "FeatureRootErrorBoundary";
        componentDidMount(): void {
            this.props.services.errorNotification.reportExecutionContextActivity(contextIdentifier);
        }
        componentDidCatch(error: ErrorWithExecutionContextStack, info: React.ErrorInfo): void {
            if (error.execution_context_stack === undefined) {
                error.execution_context_stack = [];
            }
            error.execution_context_stack.unshift({
                context_identifier: contextIdentifier,
                feature: productFeature,
            });
            error.component_stack_trace = info.componentStack;
            throw error;
        }
        render(): React.ReactElement {
            const { forwardedRef, ...props } = this.props;
            const propsWithExecutionContext = {
                ...props,
                services: servicesWithExecutionContext(contextIdentifier, this.props.services, {
                    feature: productFeature,
                }),
            };
            return React.createElement(componentConstructor, {
                ...propsWithExecutionContext,
                ref: forwardedRef,
            });
        }
    }
    let withForwardRef = React.forwardRef((props: Props, ref: React.Ref<Component>) => (<ClassFeatureRootErrorBoundary {...props} forwardedRef={ref}/>)) as any;
    if (componentConstructor.prototype instanceof PureComponent) {
        withForwardRef = pureComponent(withForwardRef);
    }
    withForwardRef.featureName = contextIdentifier;
    withForwardRef.displayName = componentConstructor.displayName;
    return withForwardRef;
}
export type WrappableComponent<Props> = React.FC<Props> & {
    productFeature?: ProductFeature;
};
export type FunctionComponentWithFeatureNameAsExecutionContext<Props> = {
    (props: Props): JSX.Element | null;
    displayName?: string;
    featureName?: string;
    productFeature?: ProductFeature;
    semanticName?: string;
    getLoggingFields?: (props: any, state?: any) => any;
};
export function functionComponentWithFeatureNameAsExecutionContext<Props extends {
    services: ServiceSet;
}>(ComponentToWrap: WrappableComponent<Props>): FunctionComponentWithFeatureNameAsExecutionContext<Props> {
    const contextIdentifier = ComponentToWrap.featureName ?? ComponentToWrap.displayName;
    const productFeature = ComponentToWrap.productFeature;
    if (!contextIdentifier) {
        throw new Error("Called withFeatureNameAsExecutionContext on a Component without a featureName or displayName.");
    }
    let wrappedComponent: WrappableComponent<Props> = (props: Props) => {
        const propsWithExecutionContext = {
            ...props,
            services: servicesWithExecutionContext(contextIdentifier, props.services, {
                feature: productFeature,
            }),
        };
        const isExotic = !!(ComponentToWrap as React.ExoticComponent).$$typeof;
        const child = isExotic ? (<ComponentToWrap {...propsWithExecutionContext}/>) : (ComponentToWrap(propsWithExecutionContext));
        return (<FeatureRootErrorBoundary {...props} contextIdentifier={contextIdentifier} productFeature={productFeature}>
                {child}
            </FeatureRootErrorBoundary>);
    };
    const pureComponentOptions = getPureComponentOptions(ComponentToWrap);
    if (pureComponentOptions) {
        wrappedComponent = pureComponent(wrappedComponent, pureComponentOptions);
    }
    wrappedComponent.displayName = ComponentToWrap.displayName;
    wrappedComponent.featureName = contextIdentifier;
    wrappedComponent.productFeature = productFeature;
    wrappedComponent.semanticName = ComponentToWrap.semanticName;
    wrappedComponent.getLoggingFields = ComponentToWrap.getLoggingFields;
    return wrappedComponent;
}
export function servicesWithExecutionContext<S extends ServiceSet>(componentOrString: {
    new (...args: any[]): React.Component<{}, {}, {}>;
    featureName: string;
} | React.FC<any> | string, services: S, executionContextStackFrame: Pick<ExecutionContextStackFrame, "metadata" | "feature"> = {}): S {
    const contextIdentifier = typeof componentOrString === "string" ? componentOrString : componentOrString.featureName;
    if (!contextIdentifier) {
        throw new Error("Called servicesWithExecutionContext on a Component without a featureName.");
    }
    return servicesWithContextIdentifierExecutionContext({ ...executionContextStackFrame, context_identifier: contextIdentifier }, services);
}
