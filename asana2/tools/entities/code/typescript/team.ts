import type { AsanaGid } from "tools/entities/code/typescript/types";
import type { Team, Group, PagerDutyRotation, ProductFeature } from "tools/entities/code/typescript/entities";
import { TeamRegistry, GroupRegistry, PagerDutyRotationRegistry, ProductFeatureRegistry } from "tools/entities/code/typescript/entities";
function createTeamWithGetters(data: Omit<Team, "group" | "pagerDutyRotations" | "productFeatures">): Team {
    const instance = data as Team;
    Object.defineProperty(instance, "group", {
        get(): Group | undefined {
            if (this.groupId === undefined) {
                return undefined;
            }
            return GroupRegistry.get(this.groupId!);
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(instance, "pagerDutyRotations", {
        get(): PagerDutyRotation[] {
            return PagerDutyRotationRegistry.values().filter(item => item.teamId === this.id);
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(instance, "productFeatures", {
        get(): ProductFeature[] {
            return ProductFeatureRegistry.values().filter(item => item.teamId === this.id);
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(instance, "toJSON", {
        value: function () {
            return {
                description: this.description,
                gid: this.gid,
                groupId: this.groupId,
                id: this.id,
                inboxGid: this.inboxGid,
                name: this.name,
                shortcode: this.shortcode,
            };
        },
        enumerable: false,
        configurable: true
    });
    return instance;
}
export type TeamsType = {
    readonly AccountManagement: Team;
    readonly AdminFoundations: Team;
    readonly AgentOrchestration: Team;
    readonly AiActivations: Team;
    readonly AiChatExperienceAce: Team;
    readonly AiDeveloperExperience: Team;
    readonly AiPlanning: Team;
    readonly AiRetrieval1: Team;
    readonly AiRetrieval2: Team;
    readonly AiSuite: Team;
    readonly AiTeammatesExperience: Team;
    readonly AiTeammatesPlatform: Team;
    readonly Api: Team;
    readonly Authorization: Team;
    readonly BackendFrameworks: Team;
    readonly CICD: Team;
    readonly CbbAndLicensing: Team;
    readonly CellInfrastructure: Team;
    readonly CentralizedPermissionsAndRoles: Team;
    readonly ChatPlatform: Team;
    readonly ClientDelivery: Team;
    readonly Code: Team;
    readonly CommunicationsExperience: Team;
    readonly CommunicationsIntegrations: Team;
    readonly ContextualDataImport: Team;
    readonly ConversionAndRetention: Team;
    readonly CoreIntegrations: Team;
    readonly CoreStorageInfrastructure: Team;
    readonly CorporateSecurity: Team;
    readonly DataGovernance: Team;
    readonly DataInfrastructureServicesAndTooling: Team;
    readonly DataPlatformInfrastructure: Team;
    readonly DesignSystems: Team;
    readonly Desktop: Team;
    readonly DetectionEngineering: Team;
    readonly Dev3: Team;
    readonly DeveloperInfrastructure: Team;
    readonly DeveloperTooling: Team;
    readonly DomainDeployment: Team;
    readonly EnterpriseInfrastructure: Team;
    readonly Fibers: Team;
    readonly FirstExperience: Team;
    readonly IntakeAndTicketingEngine: Team;
    readonly IntegrationsPlatform: Team;
    readonly KnowledgeBaseAndIntegrations: Team;
    readonly LlmFoundations: Team;
    readonly LoggingAndExperiments: Team;
    readonly LunaDb: Team;
    readonly LunaServer: Team;
    readonly MobileBaltic: Team;
    readonly MobileFoundations: Team;
    readonly MobileTatra: Team;
    readonly NoTeamOrIndividualAor: Team;
    readonly PaymentPlatform: Team;
    readonly PerformanceAndScalability: Team;
    readonly PlatformCapabilitiesAndTopologyFkaComputeEnvironment: Team;
    readonly PlatformInsights: Team;
    readonly ProductFrameworkVelocity: Team;
    readonly ProjectExecution: Team;
    readonly ProjectPlanning: Team;
    readonly Pulse: Team;
    readonly QuerySystemAndAccessControl: Team;
    readonly RedTeam: Team;
    readonly ReferenceAnything: Team;
    readonly ReportingFoundations: Team;
    readonly ResourceManagement: Team;
    readonly RulesExperience: Team;
    readonly SecurityArchitecture: Team;
    readonly SecurityDevelopment: Team;
    readonly Src: Team;
    readonly StorageReliabilityAndScalability: Team;
    readonly ThreatResponse: Team;
    readonly TicketingAndWorkOrchestration: Team;
    readonly TrackAnything: Team;
    readonly WorkIntake: Team;
};
export const Teams: TeamsType = {
    AccountManagement: createTeamWithGetters({
        description: "Account Management",
        gid: 1201938783115908 as AsanaGid,
        groupId: 1201441264399892,
        id: 1201938783115908,
        inboxGid: 1200250821320497 as AsanaGid,
        name: "AccountManagement",
        shortcode: "AM",
    }),
    AdminFoundations: createTeamWithGetters({
        description: "Admin Foundations",
        gid: 1201938783118137 as AsanaGid,
        groupId: 1201441264399893,
        id: 1201938783118137,
        inboxGid: 1201725122941219 as AsanaGid,
        name: "AdminFoundations",
    }),
    AgentOrchestration: createTeamWithGetters({
        description: "Agent Orchestration ",
        gid: 1212780187829199 as AsanaGid,
        id: 1212780187829199,
        name: "AgentOrchestration",
        shortcode: "AO",
    }),
    AiActivations: createTeamWithGetters({
        description: "AI Activations",
        gid: 1212618200576607 as AsanaGid,
        groupId: 1201441264399891,
        id: 1212618200576607,
        inboxGid: 1212914698198191 as AsanaGid,
        name: "AiActivations",
        shortcode: "AIA",
    }),
    AiChatExperienceAce: createTeamWithGetters({
        description: "AI Chat Experience (ACE)",
        gid: 1213986723908438 as AsanaGid,
        groupId: 1214032789580316,
        id: 1213986723908438,
        inboxGid: 1214136204021084 as AsanaGid,
        name: "AiChatExperienceAce",
        shortcode: "ACE",
    }),
    AiDeveloperExperience: createTeamWithGetters({
        description: "AI Dev Experience",
        gid: 1205156694451323 as AsanaGid,
        groupId: 1201441264399900,
        id: 1205156694451323,
        inboxGid: 1210384161559720 as AsanaGid,
        name: "AiDeveloperExperience",
        shortcode: "AIDEVEX",
    }),
    AiPlanning: createTeamWithGetters({
        description: "AI Planning",
        gid: 1212780187829205 as AsanaGid,
        groupId: 1212639887951187,
        id: 1212780187829205,
        name: "AiPlanning",
    }),
    AiRetrieval1: createTeamWithGetters({
        description: "AI Retrieval 1",
        gid: 1205750666010777 as AsanaGid,
        id: 1205750666010777,
        inboxGid: 1199512914159383 as AsanaGid,
        name: "AiRetrieval1",
        shortcode: "AIR",
    }),
    AiRetrieval2: createTeamWithGetters({
        description: "AI Retrieval 2",
        gid: 1213986723908437 as AsanaGid,
        groupId: 1214032789580318,
        id: 1213986723908437,
        name: "AiRetrieval2",
    }),
    AiSuite: createTeamWithGetters({
        description: "AI Suite",
        gid: 1213986723908439 as AsanaGid,
        groupId: 1214032789580318,
        id: 1213986723908439,
        inboxGid: 1214075976086459 as AsanaGid,
        name: "AiSuite",
        shortcode: "AI-SUITE",
    }),
    AiTeammatesExperience: createTeamWithGetters({
        description: "AI Teammates Experience",
        gid: 1212780187829198 as AsanaGid,
        groupId: 1214032789580317,
        id: 1212780187829198,
        inboxGid: 1213897246724887 as AsanaGid,
        name: "AiTeammatesExperience",
        shortcode: "AITX",
    }),
    AiTeammatesPlatform: createTeamWithGetters({
        description: "AI Teammates Platform ",
        gid: 1209334918520521 as AsanaGid,
        groupId: 1214032789580317,
        id: 1209334918520521,
        inboxGid: 1209393383313756 as AsanaGid,
        name: "AiTeammatesPlatform",
    }),
    Api: createTeamWithGetters({
        description: "API",
        gid: 1201938783120505 as AsanaGid,
        groupId: 1201441264399893,
        id: 1201938783120505,
        inboxGid: 1199947508335167 as AsanaGid,
        name: "Api",
        shortcode: "API",
    }),
    Authorization: createTeamWithGetters({
        description: "Authorization",
        gid: 1201938783117087 as AsanaGid,
        groupId: 1207818618570122,
        id: 1201938783117087,
        inboxGid: 1192360537257563 as AsanaGid,
        name: "Authorization",
        shortcode: "AUTHZ",
    }),
    BackendFrameworks: createTeamWithGetters({
        description: "Backend Frameworks",
        gid: 1205156694451327 as AsanaGid,
        groupId: 1209335333995489,
        id: 1205156694451327,
        inboxGid: 1165868978467529 as AsanaGid,
        name: "BackendFrameworks",
        shortcode: "BEF",
    }),
    CICD: createTeamWithGetters({
        description: "CI / CD",
        gid: 1205156694451315 as AsanaGid,
        groupId: 1209335333995489,
        id: 1205156694451315,
        inboxGid: 1209369601343482 as AsanaGid,
        name: "CICD",
        shortcode: "CI",
    }),
    CbbAndLicensing: createTeamWithGetters({
        description: "CBB & Licensing",
        gid: 1201938783115993 as AsanaGid,
        groupId: 1201441264399892,
        id: 1201938783115993,
        inboxGid: 1210702152872479 as AsanaGid,
        name: "CbbAndLicensing",
    }),
    CellInfrastructure: createTeamWithGetters({
        description: "Cell Infrastructure",
        gid: 1205156694451313 as AsanaGid,
        groupId: 1209335333995492,
        id: 1205156694451313,
        inboxGid: 1185838767996937 as AsanaGid,
        name: "CellInfrastructure",
        shortcode: "CELLINFRA",
    }),
    CentralizedPermissionsAndRoles: createTeamWithGetters({
        description: "Centralized Permissions & Roles (CPR)  ",
        gid: 1201938783117100 as AsanaGid,
        groupId: 1207818618570122,
        id: 1201938783117100,
        inboxGid: 1200257246455424 as AsanaGid,
        name: "CentralizedPermissionsAndRoles",
    }),
    ChatPlatform: createTeamWithGetters({
        description: "Chat Platform",
        gid: 1205750666010775 as AsanaGid,
        groupId: 1214032789580316,
        id: 1205750666010775,
        inboxGid: 1206649846165805 as AsanaGid,
        name: "ChatPlatform",
        shortcode: "AICHATX",
    }),
    ClientDelivery: createTeamWithGetters({
        description: "Client Delivery",
        gid: 1213994808429195 as AsanaGid,
        groupId: 1213986723908434,
        id: 1213994808429195,
        inboxGid: 1209510619437839 as AsanaGid,
        name: "ClientDelivery",
    }),
    Code: createTeamWithGetters({
        description: "Code",
        gid: 1212639887951217 as AsanaGid,
        groupId: 1212639887951187,
        id: 1212639887951217,
        inboxGid: 1212915465174427 as AsanaGid,
        name: "Code",
    }),
    CommunicationsExperience: createTeamWithGetters({
        description: "Comms Experience & Platform",
        gid: 1201938783123707 as AsanaGid,
        groupId: 1201441264399890,
        id: 1201938783123707,
        inboxGid: 1200166271605632 as AsanaGid,
        name: "CommunicationsExperience",
        shortcode: "COMMSP",
    }),
    CommunicationsIntegrations: createTeamWithGetters({
        description: "Comms Integrations",
        gid: 1208683726234739 as AsanaGid,
        groupId: 1201441264399890,
        id: 1208683726234739,
        inboxGid: 1210129447825648 as AsanaGid,
        name: "CommunicationsIntegrations",
        shortcode: "COMMSI",
    }),
    ContextualDataImport: createTeamWithGetters({
        description: "Contextual Data Import",
        gid: 1212780187829207 as AsanaGid,
        id: 1212780187829207,
        name: "ContextualDataImport",
    }),
    ConversionAndRetention: createTeamWithGetters({
        description: "Conversion & Retention (Co:Re)",
        gid: 1201938783116012 as AsanaGid,
        groupId: 1213986723908434,
        id: 1201938783116012,
        inboxGid: 1200251627857683 as AsanaGid,
        name: "ConversionAndRetention",
        shortcode: "CO-RE",
    }),
    CoreIntegrations: createTeamWithGetters({
        description: "Core Integrations",
        gid: 1213986723908436 as AsanaGid,
        id: 1213986723908436,
        inboxGid: 1210605503417224 as AsanaGid,
        name: "CoreIntegrations",
    }),
    CoreStorageInfrastructure: createTeamWithGetters({
        description: "Core Storage Infrastructure",
        gid: 1205156694451318 as AsanaGid,
        groupId: 1209335333995489,
        id: 1205156694451318,
        inboxGid: 1200415222351955 as AsanaGid,
        name: "CoreStorageInfrastructure",
        shortcode: "CSI",
    }),
    CorporateSecurity: createTeamWithGetters({
        description: "Corporate Security",
        gid: 1205156694451319 as AsanaGid,
        groupId: 1201441264399901,
        id: 1205156694451319,
        inboxGid: 1200892354962215 as AsanaGid,
        name: "CorporateSecurity",
        shortcode: "DIR",
    }),
    DataGovernance: createTeamWithGetters({
        description: "Data Governance",
        gid: 1206489634609658 as AsanaGid,
        groupId: 1201441264399893,
        id: 1206489634609658,
        inboxGid: 1206525379517193 as AsanaGid,
        name: "DataGovernance",
        shortcode: "DG",
    }),
    DataInfrastructureServicesAndTooling: createTeamWithGetters({
        description: "Data Infra Services & Tooling (fka Core Data Infra)",
        gid: 1205156694451316 as AsanaGid,
        groupId: 1201441264399897,
        id: 1205156694451316,
        inboxGid: 1203326662624320 as AsanaGid,
        name: "DataInfrastructureServicesAndTooling",
        shortcode: "DIST",
    }),
    DataPlatformInfrastructure: createTeamWithGetters({
        description: "Data Platform Infra (fka Data Infra - Warsaw)",
        gid: 1209346087003708 as AsanaGid,
        groupId: 1201441264399897,
        id: 1209346087003708,
        inboxGid: 1212971782639589 as AsanaGid,
        name: "DataPlatformInfrastructure",
        shortcode: "DPI",
    }),
    DesignSystems: createTeamWithGetters({
        description: "Design Systems",
        gid: 1205156694451322 as AsanaGid,
        groupId: 1201441264399900,
        id: 1205156694451322,
        inboxGid: 1173133012646957 as AsanaGid,
        name: "DesignSystems",
        shortcode: "DESIGNSYS",
    }),
    Desktop: createTeamWithGetters({
        description: "Desktop",
        gid: 1209334918520524 as AsanaGid,
        groupId: 1210007110490829,
        id: 1209334918520524,
        inboxGid: 1208679232278658 as AsanaGid,
        name: "Desktop",
        shortcode: "DESKTOP",
    }),
    DetectionEngineering: createTeamWithGetters({
        description: "Detection Engineering",
        gid: 1211712201462113 as AsanaGid,
        groupId: 1212663444073775,
        id: 1211712201462113,
        name: "DetectionEngineering",
    }),
    Dev3: createTeamWithGetters({
        description: "Dev 3",
        gid: 1212639887951215 as AsanaGid,
        groupId: 1212639887951187,
        id: 1212639887951215,
        inboxGid: 1211967580373194 as AsanaGid,
        name: "Dev3",
        shortcode: "CODE",
    }),
    DeveloperInfrastructure: createTeamWithGetters({
        description: "Dev Infra",
        gid: 1209334918520526 as AsanaGid,
        groupId: 1201441264399900,
        id: 1209334918520526,
        inboxGid: 1210474383101761 as AsanaGid,
        name: "DeveloperInfrastructure",
        shortcode: "DEVINFRA",
    }),
    DeveloperTooling: createTeamWithGetters({
        description: "Dev Tooling",
        gid: 1209334918520530 as AsanaGid,
        groupId: 1201441264399900,
        id: 1209334918520530,
        inboxGid: 1213091563561011 as AsanaGid,
        name: "DeveloperTooling",
        shortcode: "DEVEFF",
    }),
    DomainDeployment: createTeamWithGetters({
        description: "Domain Deployment",
        gid: 1201938783120200 as AsanaGid,
        groupId: 1201441264399893,
        id: 1201938783120200,
        inboxGid: 1200592196445252 as AsanaGid,
        name: "DomainDeployment",
        shortcode: "DODE",
    }),
    EnterpriseInfrastructure: createTeamWithGetters({
        description: "Enterprise Infrastructure",
        gid: 1205156694451324 as AsanaGid,
        groupId: 1209335333995490,
        id: 1205156694451324,
        inboxGid: 1199918067913635 as AsanaGid,
        name: "EnterpriseInfrastructure",
        shortcode: "EI",
    }),
    Fibers: createTeamWithGetters({
        description: "[Deprecated] Fibers",
        gid: 1207227822527493 as AsanaGid,
        groupId: 1209335333995489,
        id: 1207227822527493,
        inboxGid: 1209469334669160 as AsanaGid,
        name: "Fibers",
        shortcode: "FE",
    }),
    FirstExperience: createTeamWithGetters({
        description: "First Experience (FX)",
        gid: 1201938783110611 as AsanaGid,
        groupId: 1201441264399891,
        id: 1201938783110611,
        inboxGid: 1134360321202815 as AsanaGid,
        name: "FirstExperience",
        shortcode: "FX",
    }),
    IntakeAndTicketingEngine: createTeamWithGetters({
        description: "Intake & Ticketing Engine",
        gid: 1213990791515312 as AsanaGid,
        id: 1213990791515312,
        name: "IntakeAndTicketingEngine",
    }),
    IntegrationsPlatform: createTeamWithGetters({
        description: "Integrations Platform",
        gid: 1209334918520520 as AsanaGid,
        id: 1209334918520520,
        inboxGid: 1209393612303006 as AsanaGid,
        name: "IntegrationsPlatform",
        shortcode: "AII",
    }),
    KnowledgeBaseAndIntegrations: createTeamWithGetters({
        description: "Knowledge Base & Integrations",
        gid: 1212780187829206 as AsanaGid,
        id: 1212780187829206,
        name: "KnowledgeBaseAndIntegrations",
    }),
    LlmFoundations: createTeamWithGetters({
        description: "LLM Foundations",
        gid: 1206367527165562 as AsanaGid,
        id: 1206367527165562,
        inboxGid: 1205634636932943 as AsanaGid,
        name: "LlmFoundations",
        shortcode: "AICHATX",
    }),
    LoggingAndExperiments: createTeamWithGetters({
        description: "Logging & Experiments",
        gid: 1205156694451320 as AsanaGid,
        groupId: 1201441264399897,
        id: 1205156694451320,
        inboxGid: 1190628621962618 as AsanaGid,
        name: "LoggingAndExperiments",
        shortcode: "DATAEMP",
    }),
    LunaDb: createTeamWithGetters({
        description: "LunaDb",
        gid: 1205156694451328 as AsanaGid,
        groupId: 1209335333995489,
        id: 1205156694451328,
        inboxGid: 1204073877509426 as AsanaGid,
        name: "LunaDb",
        shortcode: "LDBINFRA",
    }),
    LunaServer: createTeamWithGetters({
        description: "LunaServer",
        gid: 1205156694451312 as AsanaGid,
        groupId: 1209335333995489,
        id: 1205156694451312,
        inboxGid: 7397721627616 as AsanaGid,
        name: "LunaServer",
        shortcode: "LS",
    }),
    MobileBaltic: createTeamWithGetters({
        description: "Mobile Baltic",
        gid: 1209334918520522 as AsanaGid,
        groupId: 1210007110490829,
        id: 1209334918520522,
        inboxGid: 1200132690837586 as AsanaGid,
        name: "MobileBaltic",
    }),
    MobileFoundations: createTeamWithGetters({
        description: "Mobile Foundations (MF)",
        gid: 1201938783121557 as AsanaGid,
        groupId: 1210007110490829,
        id: 1201938783121557,
        inboxGid: 1200132690837613 as AsanaGid,
        name: "MobileFoundations",
        shortcode: "MF",
    }),
    MobileTatra: createTeamWithGetters({
        description: "Mobile Tatra",
        gid: 1209334918520523 as AsanaGid,
        groupId: 1210007110490829,
        id: 1209334918520523,
        name: "MobileTatra",
    }),
    NoTeamOrIndividualAor: createTeamWithGetters({
        description: "No Team - Individual AoR ",
        gid: 1209111568205366 as AsanaGid,
        id: 1209111568205366,
        inboxGid: 1201282813473720 as AsanaGid,
        name: "NoTeamOrIndividualAor",
    }),
    PaymentPlatform: createTeamWithGetters({
        description: "Pay Platform",
        gid: 1201938783115984 as AsanaGid,
        groupId: 1201441264399892,
        id: 1201938783115984,
        inboxGid: 1199615018781071 as AsanaGid,
        name: "PaymentPlatform",
    }),
    PerformanceAndScalability: createTeamWithGetters({
        description: "Performance & Scalability",
        gid: 1205156694451317 as AsanaGid,
        groupId: 1209335333995489,
        id: 1205156694451317,
        inboxGid: 1198972465843253 as AsanaGid,
        name: "PerformanceAndScalability",
        shortcode: "PERF-SCALE",
    }),
    PlatformCapabilitiesAndTopologyFkaComputeEnvironment: createTeamWithGetters({
        description: "Platform Capabilities and Topology (fka Compute Environment)",
        gid: 1205156694451314 as AsanaGid,
        groupId: 1209335333995492,
        id: 1205156694451314,
        inboxGid: 1204258130328877 as AsanaGid,
        name: "PlatformCapabilitiesAndTopologyFkaComputeEnvironment",
        shortcode: "CE",
    }),
    PlatformInsights: createTeamWithGetters({
        description: "Platform Insights",
        gid: 1207233889608592 as AsanaGid,
        groupId: 1209335333995492,
        id: 1207233889608592,
        inboxGid: 1207245280691140 as AsanaGid,
        name: "PlatformInsights",
        shortcode: "PLAIN",
    }),
    ProductFrameworkVelocity: createTeamWithGetters({
        description: "Product Framework Velocity",
        gid: 1205156694451334 as AsanaGid,
        groupId: 1201441264399900,
        id: 1205156694451334,
        inboxGid: 1200479858784656 as AsanaGid,
        name: "ProductFrameworkVelocity",
        shortcode: "PROFV",
    }),
    ProjectExecution: createTeamWithGetters({
        description: "Project Execution (PEX)",
        gid: 1209335449303424 as AsanaGid,
        groupId: 1201441264399888,
        id: 1209335449303424,
        inboxGid: 1211521908385576 as AsanaGid,
        name: "ProjectExecution",
        shortcode: "PEX",
    }),
    ProjectPlanning: createTeamWithGetters({
        description: "Project Planning (PJP)",
        gid: 1208094334359485 as AsanaGid,
        groupId: 1201441264399888,
        id: 1208094334359485,
        inboxGid: 1199241637683009 as AsanaGid,
        name: "ProjectPlanning",
        shortcode: "PJP",
    }),
    Pulse: createTeamWithGetters({
        description: "Pulse",
        gid: 1212639887951216 as AsanaGid,
        groupId: 1212639887951187,
        id: 1212639887951216,
        inboxGid: 1212915486538749 as AsanaGid,
        name: "Pulse",
        shortcode: "PULSE",
    }),
    QuerySystemAndAccessControl: createTeamWithGetters({
        description: "Query System & Access Control",
        gid: 1208813380039900 as AsanaGid,
        groupId: 1209335333995489,
        id: 1208813380039900,
        inboxGid: 1208810469805130 as AsanaGid,
        name: "QuerySystemAndAccessControl",
        shortcode: "QUAC",
    }),
    RedTeam: createTeamWithGetters({
        description: "Red Team",
        gid: 1211712201462115 as AsanaGid,
        groupId: 1212663444073775,
        id: 1211712201462115,
        name: "RedTeam",
    }),
    ReferenceAnything: createTeamWithGetters({
        description: "Reference Anything",
        gid: 1212698447685235 as AsanaGid,
        groupId: 1209668418257142,
        id: 1212698447685235,
        inboxGid: 1212915981347314 as AsanaGid,
        name: "ReferenceAnything",
        shortcode: "TA",
    }),
    ReportingFoundations: createTeamWithGetters({
        description: "Reporting Foundations",
        gid: 1212686628515551 as AsanaGid,
        groupId: 1209668418257142,
        id: 1212686628515551,
        inboxGid: 1203294288421704 as AsanaGid,
        name: "ReportingFoundations",
        shortcode: "REPORTING",
    }),
    ResourceManagement: createTeamWithGetters({
        description: "Resource Management",
        gid: 1201938783125053 as AsanaGid,
        id: 1201938783125053,
        inboxGid: 1205650711178113 as AsanaGid,
        name: "ResourceManagement",
        shortcode: "RM",
    }),
    RulesExperience: createTeamWithGetters({
        description: "Rules Experience ",
        gid: 1207499851450256 as AsanaGid,
        id: 1207499851450256,
        inboxGid: 1211039474156700 as AsanaGid,
        name: "RulesExperience",
        shortcode: "RX",
    }),
    SecurityArchitecture: createTeamWithGetters({
        description: "Security Architecture",
        gid: 1212780187829202 as AsanaGid,
        groupId: 1201441264399901,
        id: 1212780187829202,
        inboxGid: 1211569373632041 as AsanaGid,
        name: "SecurityArchitecture",
    }),
    SecurityDevelopment: createTeamWithGetters({
        description: "Security Development",
        gid: 1212780187829203 as AsanaGid,
        groupId: 1201441264399901,
        id: 1212780187829203,
        inboxGid: 1209110305266999 as AsanaGid,
        name: "SecurityDevelopment",
    }),
    Src: createTeamWithGetters({
        description: "SRC",
        gid: 1212780187829201 as AsanaGid,
        groupId: 1201441264399901,
        id: 1212780187829201,
        name: "Src",
    }),
    StorageReliabilityAndScalability: createTeamWithGetters({
        description: "Storage Reliability & Scalability",
        gid: 1209334918520528 as AsanaGid,
        groupId: 1209335333995489,
        id: 1209334918520528,
        inboxGid: 1210810720745912 as AsanaGid,
        name: "StorageReliabilityAndScalability",
        shortcode: "SRS",
    }),
    ThreatResponse: createTeamWithGetters({
        description: "Threat Response",
        gid: 1211712201462114 as AsanaGid,
        groupId: 1212663444073775,
        id: 1211712201462114,
        name: "ThreatResponse",
    }),
    TicketingAndWorkOrchestration: createTeamWithGetters({
        description: "Ticketing & Work Orchestration",
        gid: 1212780187829208 as AsanaGid,
        id: 1212780187829208,
        name: "TicketingAndWorkOrchestration",
    }),
    TrackAnything: createTeamWithGetters({
        description: "Track Anything",
        gid: 1201938783126236 as AsanaGid,
        groupId: 1209668418257142,
        id: 1201938783126236,
        inboxGid: 1111836280172267 as AsanaGid,
        name: "TrackAnything",
        shortcode: "TA",
    }),
    WorkIntake: createTeamWithGetters({
        description: "Work Intake",
        gid: 1212780187829200 as AsanaGid,
        groupId: 1201441264399888,
        id: 1212780187829200,
        name: "WorkIntake",
    }),
} as const;
TeamRegistry.register(1201938783115908, Teams.AccountManagement);
TeamRegistry.register(1201938783118137, Teams.AdminFoundations);
TeamRegistry.register(1212780187829199, Teams.AgentOrchestration);
TeamRegistry.register(1212618200576607, Teams.AiActivations);
TeamRegistry.register(1213986723908438, Teams.AiChatExperienceAce);
TeamRegistry.register(1205156694451323, Teams.AiDeveloperExperience);
TeamRegistry.register(1212780187829205, Teams.AiPlanning);
TeamRegistry.register(1205750666010777, Teams.AiRetrieval1);
TeamRegistry.register(1213986723908437, Teams.AiRetrieval2);
TeamRegistry.register(1213986723908439, Teams.AiSuite);
TeamRegistry.register(1212780187829198, Teams.AiTeammatesExperience);
TeamRegistry.register(1209334918520521, Teams.AiTeammatesPlatform);
TeamRegistry.register(1201938783120505, Teams.Api);
TeamRegistry.register(1201938783117087, Teams.Authorization);
TeamRegistry.register(1205156694451327, Teams.BackendFrameworks);
TeamRegistry.register(1205156694451315, Teams.CICD);
TeamRegistry.register(1201938783115993, Teams.CbbAndLicensing);
TeamRegistry.register(1205156694451313, Teams.CellInfrastructure);
TeamRegistry.register(1201938783117100, Teams.CentralizedPermissionsAndRoles);
TeamRegistry.register(1205750666010775, Teams.ChatPlatform);
TeamRegistry.register(1213994808429195, Teams.ClientDelivery);
TeamRegistry.register(1212639887951217, Teams.Code);
TeamRegistry.register(1201938783123707, Teams.CommunicationsExperience);
TeamRegistry.register(1208683726234739, Teams.CommunicationsIntegrations);
TeamRegistry.register(1212780187829207, Teams.ContextualDataImport);
TeamRegistry.register(1201938783116012, Teams.ConversionAndRetention);
TeamRegistry.register(1213986723908436, Teams.CoreIntegrations);
TeamRegistry.register(1205156694451318, Teams.CoreStorageInfrastructure);
TeamRegistry.register(1205156694451319, Teams.CorporateSecurity);
TeamRegistry.register(1206489634609658, Teams.DataGovernance);
TeamRegistry.register(1205156694451316, Teams.DataInfrastructureServicesAndTooling);
TeamRegistry.register(1209346087003708, Teams.DataPlatformInfrastructure);
TeamRegistry.register(1205156694451322, Teams.DesignSystems);
TeamRegistry.register(1209334918520524, Teams.Desktop);
TeamRegistry.register(1211712201462113, Teams.DetectionEngineering);
TeamRegistry.register(1212639887951215, Teams.Dev3);
TeamRegistry.register(1209334918520526, Teams.DeveloperInfrastructure);
TeamRegistry.register(1209334918520530, Teams.DeveloperTooling);
TeamRegistry.register(1201938783120200, Teams.DomainDeployment);
TeamRegistry.register(1205156694451324, Teams.EnterpriseInfrastructure);
TeamRegistry.register(1207227822527493, Teams.Fibers);
TeamRegistry.register(1201938783110611, Teams.FirstExperience);
TeamRegistry.register(1213990791515312, Teams.IntakeAndTicketingEngine);
TeamRegistry.register(1209334918520520, Teams.IntegrationsPlatform);
TeamRegistry.register(1212780187829206, Teams.KnowledgeBaseAndIntegrations);
TeamRegistry.register(1206367527165562, Teams.LlmFoundations);
TeamRegistry.register(1205156694451320, Teams.LoggingAndExperiments);
TeamRegistry.register(1205156694451328, Teams.LunaDb);
TeamRegistry.register(1205156694451312, Teams.LunaServer);
TeamRegistry.register(1209334918520522, Teams.MobileBaltic);
TeamRegistry.register(1201938783121557, Teams.MobileFoundations);
TeamRegistry.register(1209334918520523, Teams.MobileTatra);
TeamRegistry.register(1209111568205366, Teams.NoTeamOrIndividualAor);
TeamRegistry.register(1201938783115984, Teams.PaymentPlatform);
TeamRegistry.register(1205156694451317, Teams.PerformanceAndScalability);
TeamRegistry.register(1205156694451314, Teams.PlatformCapabilitiesAndTopologyFkaComputeEnvironment);
TeamRegistry.register(1207233889608592, Teams.PlatformInsights);
TeamRegistry.register(1205156694451334, Teams.ProductFrameworkVelocity);
TeamRegistry.register(1209335449303424, Teams.ProjectExecution);
TeamRegistry.register(1208094334359485, Teams.ProjectPlanning);
TeamRegistry.register(1212639887951216, Teams.Pulse);
TeamRegistry.register(1208813380039900, Teams.QuerySystemAndAccessControl);
TeamRegistry.register(1211712201462115, Teams.RedTeam);
TeamRegistry.register(1212698447685235, Teams.ReferenceAnything);
TeamRegistry.register(1212686628515551, Teams.ReportingFoundations);
TeamRegistry.register(1201938783125053, Teams.ResourceManagement);
TeamRegistry.register(1207499851450256, Teams.RulesExperience);
TeamRegistry.register(1212780187829202, Teams.SecurityArchitecture);
TeamRegistry.register(1212780187829203, Teams.SecurityDevelopment);
TeamRegistry.register(1212780187829201, Teams.Src);
TeamRegistry.register(1209334918520528, Teams.StorageReliabilityAndScalability);
TeamRegistry.register(1211712201462114, Teams.ThreatResponse);
TeamRegistry.register(1212780187829208, Teams.TicketingAndWorkOrchestration);
TeamRegistry.register(1201938783126236, Teams.TrackAnything);
TeamRegistry.register(1212780187829200, Teams.WorkIntake);
