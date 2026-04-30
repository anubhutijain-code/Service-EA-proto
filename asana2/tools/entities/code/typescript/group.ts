import type { AsanaGid } from "tools/entities/code/typescript/types";
import type { Group, GroupOfGroups, Team } from "tools/entities/code/typescript/entities";
import { GroupRegistry, GroupOfGroupsRegistry, TeamRegistry } from "tools/entities/code/typescript/entities";
function createGroupWithGetters(data: Omit<Group, "groupOfGroups" | "teams">): Group {
    const instance = data as Group;
    Object.defineProperty(instance, "groupOfGroups", {
        get(): GroupOfGroups | undefined {
            if (this.groupOfGroupsId === undefined) {
                return undefined;
            }
            return GroupOfGroupsRegistry.get(this.groupOfGroupsId!);
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(instance, "teams", {
        get(): Team[] {
            return TeamRegistry.values().filter(item => item.groupId === this.id);
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(instance, "toJSON", {
        value: function () {
            return {
                description: this.description,
                gid: this.gid,
                groupOfGroupsId: this.groupOfGroupsId,
                id: this.id,
                name: this.name,
            };
        },
        enumerable: false,
        configurable: true
    });
    return instance;
}
export type GroupsType = {
    readonly Adapt: Group;
    readonly Admin: Group;
    readonly Adoption: Group;
    readonly AiFoundations: Group;
    readonly AiStudio: Group;
    readonly AiTeammates: Group;
    readonly AsanaForDev: Group;
    readonly AsanaForService: Group;
    readonly Comms: Group;
    readonly ContentDesign: Group;
    readonly Coordinate: Group;
    readonly Data: Group;
    readonly DataInfrastructure: Group;
    readonly DesignSystems: Group;
    readonly DeveloperProductivity: Group;
    readonly Ecosystem: Group;
    readonly EnterpriseInfrastructure: Group;
    readonly Expansion: Group;
    readonly Mobile: Group;
    readonly Pay: Group;
    readonly Platform: Group;
    readonly ProductInfrastructure: Group;
    readonly RAndDOps: Group;
    readonly SecurityEngineering: Group;
    readonly SharingAndPermissions: Group;
    readonly Src: Group;
    readonly Storm: Group;
};
export const Groups: GroupsType = {
    Adapt: createGroupWithGetters({
        description: "Adapt",
        gid: 1209668418257142 as AsanaGid,
        groupOfGroupsId: 1209335461188760,
        id: 1209668418257142,
        name: "Adapt",
    }),
    Admin: createGroupWithGetters({
        description: "Admin",
        gid: 1201441264399893 as AsanaGid,
        id: 1201441264399893,
        name: "Admin",
    }),
    Adoption: createGroupWithGetters({
        description: "Adoption",
        gid: 1201441264399891 as AsanaGid,
        groupOfGroupsId: 1209335461188761,
        id: 1201441264399891,
        name: "Adoption",
    }),
    AiFoundations: createGroupWithGetters({
        description: "AI Foundations",
        gid: 1214032789580316 as AsanaGid,
        groupOfGroupsId: 1205155850225053,
        id: 1214032789580316,
        name: "AiFoundations",
    }),
    AiStudio: createGroupWithGetters({
        description: "AI Studio",
        gid: 1214032789580318 as AsanaGid,
        groupOfGroupsId: 1205155850225053,
        id: 1214032789580318,
        name: "AiStudio",
    }),
    AiTeammates: createGroupWithGetters({
        description: "AI Teammates",
        gid: 1214032789580317 as AsanaGid,
        groupOfGroupsId: 1205155850225053,
        id: 1214032789580317,
        name: "AiTeammates",
    }),
    AsanaForDev: createGroupWithGetters({
        description: "Asana for Dev",
        gid: 1212639887951187 as AsanaGid,
        groupOfGroupsId: 1212639887951184,
        id: 1212639887951187,
        name: "AsanaForDev",
    }),
    AsanaForService: createGroupWithGetters({
        description: "Asana for Service",
        gid: 1212639887951188 as AsanaGid,
        groupOfGroupsId: 1212639887951185,
        id: 1212639887951188,
        name: "AsanaForService",
    }),
    Comms: createGroupWithGetters({
        description: "Comms",
        gid: 1201441264399890 as AsanaGid,
        groupOfGroupsId: 1209335461188760,
        id: 1201441264399890,
        name: "Comms",
    }),
    ContentDesign: createGroupWithGetters({
        description: "Content Design",
        gid: 1209335543120611 as AsanaGid,
        id: 1209335543120611,
        name: "ContentDesign",
    }),
    Coordinate: createGroupWithGetters({
        description: "Coordinate",
        gid: 1201441264399888 as AsanaGid,
        groupOfGroupsId: 1209335461188760,
        id: 1201441264399888,
        name: "Coordinate",
    }),
    Data: createGroupWithGetters({
        description: "Data",
        gid: 1210701669675047 as AsanaGid,
        id: 1210701669675047,
        name: "Data",
    }),
    DataInfrastructure: createGroupWithGetters({
        description: "Data Infrastructure",
        gid: 1201441264399897 as AsanaGid,
        groupOfGroupsId: 1201627395238813,
        id: 1201441264399897,
        name: "DataInfrastructure",
    }),
    DesignSystems: createGroupWithGetters({
        description: "Design Systems",
        gid: 1209335543120612 as AsanaGid,
        groupOfGroupsId: 1209335461188763,
        id: 1209335543120612,
        name: "DesignSystems",
    }),
    DeveloperProductivity: createGroupWithGetters({
        description: "Developer Productivity ",
        gid: 1201441264399900 as AsanaGid,
        groupOfGroupsId: 1212780509544590,
        id: 1201441264399900,
        name: "DeveloperProductivity",
    }),
    Ecosystem: createGroupWithGetters({
        description: "Ecosystem",
        gid: 1212663444073774 as AsanaGid,
        id: 1212663444073774,
        name: "Ecosystem",
    }),
    EnterpriseInfrastructure: createGroupWithGetters({
        description: "Enterprise Infrastructure",
        gid: 1209335333995490 as AsanaGid,
        groupOfGroupsId: 1201627395238813,
        id: 1209335333995490,
        name: "EnterpriseInfrastructure",
    }),
    Expansion: createGroupWithGetters({
        description: "Expansion",
        gid: 1213986723908434 as AsanaGid,
        groupOfGroupsId: 1209335461188761,
        id: 1213986723908434,
        name: "Expansion",
    }),
    Mobile: createGroupWithGetters({
        description: "Mobile",
        gid: 1210007110490829 as AsanaGid,
        groupOfGroupsId: 1209335461188760,
        id: 1210007110490829,
        name: "Mobile",
    }),
    Pay: createGroupWithGetters({
        description: "Pay",
        gid: 1201441264399892 as AsanaGid,
        groupOfGroupsId: 1209335461188761,
        id: 1201441264399892,
        name: "Pay",
    }),
    Platform: createGroupWithGetters({
        description: "Platform",
        gid: 1209335333995492 as AsanaGid,
        groupOfGroupsId: 1201627395238813,
        id: 1209335333995492,
        name: "Platform",
    }),
    ProductInfrastructure: createGroupWithGetters({
        description: "Product Infrastructure ",
        gid: 1209335333995489 as AsanaGid,
        groupOfGroupsId: 1201627395238813,
        id: 1209335333995489,
        name: "ProductInfrastructure",
    }),
    RAndDOps: createGroupWithGetters({
        description: "R&D Ops",
        gid: 1209335543120614 as AsanaGid,
        id: 1209335543120614,
        name: "RAndDOps",
    }),
    SecurityEngineering: createGroupWithGetters({
        description: "Security Engineering",
        gid: 1201441264399901 as AsanaGid,
        groupOfGroupsId: 1212780509544589,
        id: 1201441264399901,
        name: "SecurityEngineering",
    }),
    SharingAndPermissions: createGroupWithGetters({
        description: "Sharing & Permissions",
        gid: 1207818618570122 as AsanaGid,
        id: 1207818618570122,
        name: "SharingAndPermissions",
    }),
    Src: createGroupWithGetters({
        description: "SRC",
        gid: 1213986723908435 as AsanaGid,
        id: 1213986723908435,
        name: "Src",
    }),
    Storm: createGroupWithGetters({
        description: "STORM",
        gid: 1212663444073775 as AsanaGid,
        groupOfGroupsId: 1212780509544589,
        id: 1212663444073775,
        name: "Storm",
    }),
} as const;
GroupRegistry.register(1209668418257142, Groups.Adapt);
GroupRegistry.register(1201441264399893, Groups.Admin);
GroupRegistry.register(1201441264399891, Groups.Adoption);
GroupRegistry.register(1214032789580316, Groups.AiFoundations);
GroupRegistry.register(1214032789580318, Groups.AiStudio);
GroupRegistry.register(1214032789580317, Groups.AiTeammates);
GroupRegistry.register(1212639887951187, Groups.AsanaForDev);
GroupRegistry.register(1212639887951188, Groups.AsanaForService);
GroupRegistry.register(1201441264399890, Groups.Comms);
GroupRegistry.register(1209335543120611, Groups.ContentDesign);
GroupRegistry.register(1201441264399888, Groups.Coordinate);
GroupRegistry.register(1210701669675047, Groups.Data);
GroupRegistry.register(1201441264399897, Groups.DataInfrastructure);
GroupRegistry.register(1209335543120612, Groups.DesignSystems);
GroupRegistry.register(1201441264399900, Groups.DeveloperProductivity);
GroupRegistry.register(1212663444073774, Groups.Ecosystem);
GroupRegistry.register(1209335333995490, Groups.EnterpriseInfrastructure);
GroupRegistry.register(1213986723908434, Groups.Expansion);
GroupRegistry.register(1210007110490829, Groups.Mobile);
GroupRegistry.register(1201441264399892, Groups.Pay);
GroupRegistry.register(1209335333995492, Groups.Platform);
GroupRegistry.register(1209335333995489, Groups.ProductInfrastructure);
GroupRegistry.register(1209335543120614, Groups.RAndDOps);
GroupRegistry.register(1201441264399901, Groups.SecurityEngineering);
GroupRegistry.register(1207818618570122, Groups.SharingAndPermissions);
GroupRegistry.register(1213986723908435, Groups.Src);
GroupRegistry.register(1212663444073775, Groups.Storm);
