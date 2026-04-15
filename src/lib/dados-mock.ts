export type StatusTarefa = "pendente" | "em_andamento" | "concluida";

export type Tarefa = {
  id: string;
  titulo: string;
  prazo: string;
  status: StatusTarefa;
  prioridade: "alta" | "media" | "baixa";
};

export type Reuniao = {
  id: string;
  titulo: string;
  data: string;
  hora: string;
  local: string;
  participantes: string;
};

export type Despacho = {
  id: string;
  numero: string;
  assunto: string;
  destino: string;
  data: string;
  situacao: "rascunho" | "assinado" | "enviado";
};

export type Diaria = {
  id: string;
  servidor: string;
  destino: string;
  dias: number;
  valor: string;
  processo: string;
};

export type Atendimento = {
  id: string;
  cidadao: string;
  assunto: string;
  data: string;
  canal: "presencial" | "telefone" | "oficio";
  encaminhamento: string;
};

export const tarefasMock: Tarefa[] = [
  {
    id: "1",
    titulo: "Revisar minuta do decreto de calamidade pública",
    prazo: "2026-04-18",
    status: "pendente",
    prioridade: "alta",
  },
  {
    id: "2",
    titulo: "Aprovar pauta da reunião com secretários",
    prazo: "2026-04-16",
    status: "em_andamento",
    prioridade: "alta",
  },
  {
    id: "3",
    titulo: "Discurso para inauguração do hospital regional",
    prazo: "2026-04-22",
    status: "pendente",
    prioridade: "media",
  },
  {
    id: "4",
    titulo: "Sancionar PL de incentivo à agricultura familiar",
    prazo: "2026-04-14",
    status: "concluida",
    prioridade: "media",
  },
];

export const reunioesMock: Reuniao[] = [
  {
    id: "1",
    titulo: "Conselho de políticas públicas",
    data: "2026-04-17",
    hora: "09:00",
    local: "Palácio — Sala Nobre",
    participantes: "Secretários de Estado, Casa Civil",
  },
  {
    id: "2",
    titulo: "Reunião com bancada federal",
    data: "2026-04-19",
    hora: "14:30",
    local: "Gabinete",
    participantes: "Deputados estaduais, assessoria",
  },
  {
    id: "3",
    titulo: "Comitiva com prefeitos — interior",
    data: "2026-04-21",
    hora: "08:00",
    local: "Município de São José do Vale",
    participantes: "AMUN, Secretaria de Desenvolvimento Regional",
  },
];

export const despachosMock: Despacho[] = [
  {
    id: "1",
    numero: "001/2026",
    assunto: "Nomeação de comissão técnica — educação",
    destino: "Secretaria de Educação",
    data: "2026-04-12",
    situacao: "assinado",
  },
  {
    id: "2",
    numero: "002/2026",
    assunto: "Solicitação de relatório de obras — DER",
    destino: "Secretaria de Infraestrutura",
    data: "2026-04-14",
    situacao: "enviado",
  },
  {
    id: "3",
    numero: "003/2026",
    assunto: "Convocação audiência pública — orçamento",
    destino: "Casa Civil",
    data: "2026-04-15",
    situacao: "rascunho",
  },
];

export const diariasMock: Diaria[] = [
  {
    id: "1",
    servidor: "Maria Silva — assessora",
    destino: "Brasília — articulação federativa",
    dias: 3,
    valor: "R$ 2.340,00",
    processo: "2026.001.12345-6",
  },
  {
    id: "2",
    servidor: "João Pereira — chefe de gabinete",
    destino: "Interior — visita técnica a obras",
    dias: 2,
    valor: "R$ 890,00",
    processo: "2026.001.12340-1",
  },
];

export const atendimentosMock: Atendimento[] = [
  {
    id: "1",
    cidadao: "Associação de moradores — Bairro Novo",
    assunto: "Pavimentação e iluminação pública",
    data: "2026-04-15",
    canal: "presencial",
    encaminhamento: "DER + Secretaria de Urbanismo",
  },
  {
    id: "2",
    cidadao: "Joana Costa",
    assunto: "Fila de cirurgia eletiva — SUS estadual",
    data: "2026-04-15",
    canal: "telefone",
    encaminhamento: "Secretaria de Saúde — ouvidoria",
  },
  {
    id: "3",
    cidadao: "Sindicato dos professores",
    assunto: "Reajuste e concurso público",
    data: "2026-04-14",
    canal: "oficio",
    encaminhamento: "Secretaria de Educação — reunião agendada",
  },
];
