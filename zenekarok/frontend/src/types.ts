export interface Zenekar {
    id: number;
    nev: string;
    stilus_id: number;
    orszag: string;
    varos: string;
    aktiv_evek: string;
    tagok: string;
    legsikeresebb_album: string;
    kep_url: string;
  }
  
  export type UjZenekar = Omit<Zenekar, 'id'>;
  
  export interface Stilus {
    id: number;
    stilus_neve: string;
  }