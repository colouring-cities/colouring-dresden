/**
 * An enumeration of all categories in the system.
 * The string value is also the category URL slug.
 */
export enum Category {
    AgeHistory = 'age-history',
    Community = 'community',
    PlanningConservation = 'planning-conservation',
    WaterGreenInfrastructure = 'water-green-infrastructure',
    LandUse = 'land-use',
    Location = 'location',
    UrbanInfrastructure = 'urban-infrastructure',
    DisasterManagement = 'disaster-management',
    ConstructionDesign = 'construction-design',
    RetrofitCondition = 'retrofit-condition',
    EnergyPerformance = 'energy-performance',
    TypologySize = 'typology-size',
}

/**
 * This is the sole configuration variable that defines the order of the categories
 * in the category grid. The order in the enum definition or the other configs does
 * not affect the order of the grid.
 */
export const categoriesOrder: Category[] = [
    Category.Location,
    Category.LandUse,
    Category.TypologySize,
    Category.ConstructionDesign,
    Category.AgeHistory,
    Category.PlanningConservation,
    Category.RetrofitCondition,
    Category.EnergyPerformance,
    Category.WaterGreenInfrastructure,
    Category.UrbanInfrastructure,
    Category.DisasterManagement,
    Category.Community,
];

interface CategoryDefinition {
    slug: string;
    name: string;
    aboutUrl: string;
    intro: string;
}

export const categoriesConfig: {[key in Category]: CategoryDefinition} = {
    [Category.AgeHistory]: {
        slug: 'age-history',
        name: 'Alter & Geschichte',
        aboutUrl: 'https://colouring.dresden.ioer.info/kacheln#c773',
        intro: 'Informationen zum Gebäudealter helfen, die historische Entwicklung unserer Stadt zu verstehen, den Sanierungsbedarf abzuschätzen und Maßnahmen für Klimaschutz und Klimaanpassung zu planen.',
    },
    [Category.Community]: {
        slug: 'community',
        name: 'Community',
        aboutUrl: 'https://github.com/colouring-cities/manual/wiki/E1.--DATA#12-community',
        intro: 'Informationen zur Bedeutung von Gebäuden für die Bevölkerung helfen, lokale Bedürfnisse besser zu verstehen und lebenswerte Stadtquartiere zu gestalten.',
    },
    [Category.PlanningConservation]: {
        slug: 'planning-conservation',
        name: 'Planung & Denkmalschutz',
        aboutUrl: 'https://github.com/colouring-cities/manual/wiki/E1.--DATA#5-construction',
        intro: 'Informationen zu Denkmalschutz und planungsrechtlichen Rahmenbedingungen helfen, das baukulturelle Erbe unserer Stadt zu bewahren und die zukünftige Nutzung und Entwicklung von Gebäuden zu planen.',
    },
    [Category.WaterGreenInfrastructure]: {
        slug: 'water-green-infrastructure',
        name: 'Grün- & Wasser- infrastruktur',
        aboutUrl: 'https://github.com/colouring-cities/manual/wiki/E1.--DATA#10-energy-performance',
        intro: 'Informationen zur Gebäudebegrünung und Wasserinfrastruktur helfen, das Stadtklima zu verbessern, den Wasserverbrauch zu reduzieren und die Stadt an den Klimawandel anzupassen.',
    },
    [Category.LandUse]: {
        slug: 'land-use',
        name: 'Nutzung & Eigentum',
        aboutUrl: 'https://colouring.dresden.ioer.info/kacheln#c748',
        intro: 'Informationen zur Gebäudenutzung und zu Eigentumsverhältnissen helfen, die Entwicklung unserer Stadt zu verstehen und Wohnraum, Infrastruktur und öffentliche Einrichtungen bedarfsgerecht zu planen.',
    },
    [Category.Location]: {
        slug: 'location',
        name: 'Standort',
        aboutUrl: 'https://colouring.dresden.ioer.info/kacheln#c745',
        intro: 'Standort und Adresse helfen, Gebäude eindeutig zu identifizieren und Informationen aus verschiedenen Quellen zusammenzuführen.',
    },
    [Category.UrbanInfrastructure]: {
        slug: 'urban-infrastructure',
        name: 'Städtische Infrastruktur',
        aboutUrl: 'https://github.com/colouring-cities/manual/wiki/E1.--DATA#9-planning',
        intro: 'Informationen zum Gebäudeumfeld und zur städtischen Infrastruktur helfen, Gebäude in ihrem räumlichen Kontext zu verstehen und die Entwicklung unserer Stadtquartiere zu unterstützen.',
    },
    [Category.DisasterManagement]: {
        slug: 'disaster-management',
        name: 'Resilienz',
        aboutUrl: 'https://colouring.dresden.ioer.info/kacheln#c776',
        intro: 'Informationen zur Gefährdung und Widerstandsfähigkeit von Gebäuden helfen, Risiken durch Extremwetter zu erkennen und unseren Gebäudebestand besser an den Klimawandel anzupassen.'
    },
    [Category.ConstructionDesign]: {
        slug: 'construction-design',
        name: 'Konstruktion & Gestaltung',
        aboutUrl: 'https://colouring.dresden.ioer.info/kacheln#c770',
        intro: 'Informationen zu Bauweise, Materialien, Gebäudezustand und Architektur sind eine wichtige Grundlage für den Erhalt der Baukultur, die Gebäudesanierung und die Kreislaufwirtschaft im Bauwesen.',
    },
    [Category.RetrofitCondition]: {
        slug: 'retrofit-condition',
        name: 'Sanierung & Zustand',
        aboutUrl: 'https://github.com/colouring-cities/manual/wiki/E1.--DATA#7-street-context',
        intro: 'Informationen zum baulichen Zustand und zu bisherigen Sanierungen helfen, den Sanierungsbedarf abzuschätzen, die Lebensdauer von Gebäuden zu verlängern und Ressourcen zu schonen.',
    },
    [Category.EnergyPerformance]: {
        slug: 'energy-performance',
        name: 'Energie',
        aboutUrl: 'https://github.com/colouring-cities/manual/wiki/E1.--DATA#8-team',
        intro: 'Informationen zum Energiebedarf, zur Energieeffizienz und zur Wärmeversorgung von Gebäuden helfen, Energieeinsparpotenziale zu erkennen und Maßnahmen zum Klimaschutz zu planen.',
    },
    [Category.TypologySize]: {
        slug: 'typology-size',
        name: 'Typologie & Größe',
        aboutUrl: 'https://colouring.dresden.ioer.info/kacheln#c751',
        intro: 'Informationen zu Gebäudetypen, Größe und Form helfen, die bauliche Struktur unserer Stadt zu verstehen, den Gebäudebestand zu analysieren und Maßnahmen zur nachhaltigen Stadtentwicklung zu planen.',
    },
};
