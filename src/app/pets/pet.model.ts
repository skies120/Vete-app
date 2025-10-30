export interface Pet {
  id: string;
  name?: string | null;
  species?: string | null;
  owner: {
    id: string;
    name?: string | null;
    phone?: string | null;
  };
}
