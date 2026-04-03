export type Evento = {
  id?:string,
  nome: string;
  local: string;
  data: any; 
}

export type Filme = {
  id?:string,
  titulo: string;
  estrelas?: number
  qtdeAvaliacoes?: number 
}

export type TipoComponente = "Evento" | "Filme" 