import { IndexTable } from "asana/web/index_table/index_table";
import type { ColumnDataType, ColumnConfig } from "asana/web/index_table/index_table_constants";
import { getRandomAvatarIllustrationColor, getRandomAvatarStyle, getRandomColor, getRandomSentiment, } from "asana/web/index_table/preview/index_table_preview_helpers";
import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { FacepileStructure } from "asana/web/ui/avatar/facepile/facepile_structure";
import { AvatarIllustration } from "asana/web/ui/avatar/illustration/avatar_illustration";
import { SubtleIconButton } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import { StatusChip } from "asana/web/ui/chip/status_chip";
import { DotFillIcon } from "asana/web/ui/icons/dot_fill_icon";
import { MoreIcon } from "asana/web/ui/icons/more_icon";
import { Pill } from "asana/web/ui/pills/pill";
import { HStack } from "asana/web/ui/stack/h_stack";
import { ColorChipMiniIcon } from "luna-ui/src/components/project_widgets/color_chip_mini_icon";
import { hash } from "luna/web/tsutil/hash";
import { insecureMulberry32 } from "luna/web/tsutil/random";
import React from "react";
interface IndexTablePreviewProps<VisibleColumnKey extends string> {
    indexTableName: string;
    columnsConfig: ColumnConfig<VisibleColumnKey>[];
    services: UiServiceSet;
    getPreviewType: (columnKey: VisibleColumnKey) => ColumnDataType;
}
export const IndexTablePreview = <VisibleColumnKey extends string>({ columnsConfig, indexTableName, services, getPreviewType, }: IndexTablePreviewProps<VisibleColumnKey>): React.ReactElement => {
    return (<IndexTable className="IndexTablePreview" sortableColumns={[]} rowData={new Array(15).fill({})} columnsConfig={columnsConfig} services={services} onScrollToBottom={() => { }} isLoading={false} currentSort={null} onSort={() => { }} renderCellContents={({ columnKey, rowNum }) => {
            const previewType = getPreviewType(columnKey);
            const rand = insecureMulberry32(hash(indexTableName) + hash(columnKey) + rowNum);
            switch (previewType) {
                case "shortText":
                    return <div className="IndexTablePreview-shortTextContent"/>;
                case "text":
                    return <div className="IndexTablePreview-textContent"/>;
                case "number":
                    return <div className="IndexTablePreview-numberContent"/>;
                case "status":
                    return (<HStack>
                                <StatusChip icon={<DotFillIcon />} sentiment={getRandomSentiment(rand())} size="small" services={services} label={<div className="IndexTablePreview-statusChipText"/>}/>
                            </HStack>);
                case "options":
                    const randomPillCount = Math.floor(rand() * 4);
                    return (<HStack gap="spacing-8">
                                {Array.from({ length: randomPillCount }).map((_, index) => {
                            const randomPillColor = getRandomColor(rand());
                            return (<Pill key={index} size="small" color={randomPillColor} services={services}>
                                            <div className="IndexTablePreview-pillContent"/>
                                        </Pill>);
                        })}
                            </HStack>);
                case "wgo":
                    return (<Pill size="small" color="none" services={services}>
                                <HStack align="center">
                                    <ColorChipMiniIcon color={getRandomColor(rand())} services={services}/>
                                    <div className="IndexTablePreview-pillContent"/>
                                </HStack>
                            </Pill>);
                case "facepile":
                    const randomNumUsers = Math.floor(rand() * 3) + 2;
                    return (<FacepileStructure services={services}>
                                {Array.from({ length: randomNumUsers }).map((_, index) => {
                            return (<AvatarIllustration key={index} color={getRandomAvatarIllustrationColor(rand())} size="medium" personStyle={getRandomAvatarStyle(rand())}/>);
                        })}
                            </FacepileStructure>);
                case "actions":
                    return (<SubtleIconButton aria-label="" icon={<MoreIcon />} services={services} size="medium"/>);
                default:
                    const _exhaustiveCheck: never = previewType;
                    return _exhaustiveCheck;
            }
        }}/>);
};
