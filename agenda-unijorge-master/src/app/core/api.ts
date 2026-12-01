export const API_URL = 'https://dummyjson.com';

export interface RespostaLogin {
  accessToken?: string;
  token?: string;
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
}

export interface PerfilUsuario {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  image: string;
}

export interface Endereco {
  rua: string;
  bairro: string;
  cidade: string;
  uf: string;
  cep: string;
}

export interface ViaCepDTO {
  logradouro: string;
  bairro: string;
  localidade: string;
  uf: string;
  cep: string;
  erro?: boolean | string;
}