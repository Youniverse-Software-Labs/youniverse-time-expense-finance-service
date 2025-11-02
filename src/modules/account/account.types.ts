export type AccountValue = {
    id: number;
    buchungsdatum: string;
    betrag: Big;
};

export type AccountWithHierarchy = {
    id: number;
    name: string;
    parent_id: number;
    keywords?: string;
    formula: string;
    level: string;
};
