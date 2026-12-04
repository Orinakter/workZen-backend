export interface ICreateCompany {
  name: string;
  description?: string;
  website?: string;
  logo?: string;
  location?: string;
  industry?: string;
}

export interface IUpdateCompany{
  name?: string;
  description?: string;
  website?: string;
  logo?: string;
  location?: string;
  industry?: string;

}