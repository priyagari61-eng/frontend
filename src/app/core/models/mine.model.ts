export interface Mine {
    id?: number;
    mineName: string;
    mineCode: string;
    mineType: string;
    location: string;
    contactPerson: string;
    contactPhone: string;
    isActive?: boolean;
}

export const MINE_TYPES = [
    'Open-pit',
    'Underground',
    'Quarry',
    'Placer',
    'In-situ',
    'Other'
];
