import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { TxNode } from "asana/web/services/localization/localization_service";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { EmptyState } from "asana/web/ui/empty_state/empty_state";
import type { StorytellingIllustrationComponent } from "asana/web/ui/illustrations/story_telling/internal/storytelling_illustration";
import { HStack } from "asana/web/ui/stack/h_stack";
interface IndexTableEmptyStateProps {
    StorytellingIllustrationComponent: StorytellingIllustrationComponent;
    heading: string;
    subHeading: TxNode;
    createObjectButton?: React.ReactElement;
    onClearFilters?: () => void;
    services: UiServiceSet;
}
export const IndexTableEmptyState: React.FC<IndexTableEmptyStateProps> = ({ StorytellingIllustrationComponent, services, heading, subHeading, onClearFilters, createObjectButton, }) => {
    const { tx } = services.localization;
    return (<HStack justify="center" align="center" className="IndexTableEmptyState">
            <EmptyState StorytellingIllustrationComponent={StorytellingIllustrationComponent} heading={heading} subHeading={subHeading} buttons={[
            ...(onClearFilters
                ? [
                    <SecondaryButton key="clearButton" onClick={onClearFilters} services={services} size="medium">
                                  {tx("Clear filters")}
                              </SecondaryButton>,
                ]
                : []),
            ...(createObjectButton ? [createObjectButton] : []),
        ]} services={services}/>
        </HStack>);
};
IndexTableEmptyState.displayName = "IndexTableEmptyState";
