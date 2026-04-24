import { IndexTableEmptyState } from "asana/web/index_table/index_table_empty_state";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { WorkflowShapesStorytellingIllustration } from "asana/web/ui/illustrations/story_telling/assets/workflow_shapes_storytelling_illustration/workflow_shapes_storytelling_illustration";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "IndexTableEmptyState",
    category: "Index Table",
}, s => s.install(uiServiceSet), t => {
    example(`without clear filters button`, () => {
        const services = t.services;
        const { tx } = services.localization;
        return (<IndexTableEmptyState StorytellingIllustrationComponent={WorkflowShapesStorytellingIllustration} heading={tx("You don't have any {variant} yet", { variant: "Rules" })} subHeading={tx("Automate routine work to keep work moving faster")} services={services}/>);
    });
    example(`with clear filters button`, () => {
        const services = t.services;
        const { tx } = services.localization;
        return (<IndexTableEmptyState StorytellingIllustrationComponent={WorkflowShapesStorytellingIllustration} heading={tx("You don't have any {variant} yet", { variant: "Rules" })} subHeading={tx("Automate routine work to keep work moving faster")} services={services} onClearFilters={() => { }}/>);
    });
    example(`with clear filters button and create object button`, () => {
        const services = t.services;
        const { tx } = services.localization;
        return (<IndexTableEmptyState StorytellingIllustrationComponent={WorkflowShapesStorytellingIllustration} heading={tx("You don't have any {variant} yet", { variant: "Rules" })} subHeading={tx("Automate routine work to keep work moving faster")} services={services} onClearFilters={() => { }} createObjectButton={<SecondaryButton services={services} size="medium">
                            {tx("Create rule")}
                        </SecondaryButton>}/>);
    });
});
