export type Outcome= "home" | "draw" | "away";


export interface Sport{
    id: string;
    name: string;
    icon: string;
    count: number;
}

export interface Match{
    id: string;
    sportId: string;
    league: string;
    kickoff: string;
    home: string;
    away: string;
    odds: Record<Outcome,number>;
    live?:boolean;
    score?:[number,number];
    minute?: number;
}
export interface Selection{
    matchId: string;
    outcome:Outcome;
    pick: string;
    matchName: string;
    price: number;
}