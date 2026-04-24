import type { AvatarIllustrationColor } from "asana/web/ui/avatar/illustration/avatar_illustration";
import type { AvatarIllustrationPersonPathsStyle } from "asana/web/ui/avatar/illustration/avatar_illustration_person_paths";
import type { StatusChipSentiment } from "asana/web/ui/chip/status_chip";
import type { CustomizationColor } from "asana/web/ui/colors/color_helpers";
export const getRandomColor = (randomNumber: number): CustomizationColor => {
    const scopedRandomNumber = Math.floor(randomNumber * 16) + 1;
    switch (scopedRandomNumber) {
        case 1:
            return "none";
        case 2:
            return "red";
        case 3:
            return "orange";
        case 4:
            return "yellow-orange";
        case 5:
            return "yellow";
        case 6:
            return "yellow-green";
        case 7:
            return "green";
        case 8:
            return "blue-green";
        case 9:
            return "aqua";
        case 10:
            return "blue";
        case 11:
            return "indigo";
        case 12:
            return "purple";
        case 13:
            return "magenta";
        case 14:
            return "hot-pink";
        case 15:
            return "pink";
        case 16:
            return "cool-gray";
        default:
            return "none";
    }
};
export const getRandomSentiment = (randomNumber: number): StatusChipSentiment => {
    const scopedRandomNumber = Math.floor(randomNumber * 10) + 1;
    if (scopedRandomNumber >= 10) {
        return "danger";
    }
    else if (scopedRandomNumber >= 9) {
        return "warning";
    }
    else {
        return "success";
    }
};
export const getRandomAvatarStyle = (randomNumber: number): AvatarIllustrationPersonPathsStyle => {
    const scopedRandomNumber = Math.floor(randomNumber * 12) + 1;
    switch (scopedRandomNumber) {
        case 1:
            return 1;
        case 2:
            return 2;
        case 3:
            return 3;
        case 4:
            return 4;
        case 5:
            return 5;
        case 6:
            return 6;
        case 7:
            return 7;
        case 8:
            return 8;
        case 9:
            return 9;
        case 10:
            return 10;
        case 11:
            return 11;
        case 12:
            return 12;
        default:
            return 1;
    }
};
export const getRandomAvatarIllustrationColor = (randomNumber: number): AvatarIllustrationColor => {
    const scopedRandomNumber = Math.floor(randomNumber * 5) + 1;
    switch (scopedRandomNumber) {
        case 1:
            return "gray";
        case 2:
            return "purple";
        case 3:
            return "blue";
        case 4:
            return "green";
        case 5:
            return "orange";
        default:
            return "gray";
    }
};
