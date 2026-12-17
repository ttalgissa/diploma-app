// Campos-chave do JSON do diploma.
// Campo vazio/nulo: "obrigatorios" = ERRO, "avisos" = AVISO, "ignorar" = nada.
// Campos fora dessas listas podem vir vazios sem gerar nada.
//
// Como escrever um caminho (maiúsculas/minúsculas tanto faz):
//   "diplomas[].NOMEDIPLOMADO"  -> campo dentro de cada item da lista "diplomas"
//   "*"                         -> qualquer trecho de nome, em UM nível (ex.: "diplomas[].*ENDERECO*")
//   "**"                        -> qualquer caminho, em quantos níveis forem (ex.: "**.Aluno.**")
window.REGRAS = {
  obrigatorios: [
    // ---------- Dados da instituição (IES emissora, mantenedora, atos, responsável) ----------
    'diplomas[].NOMEIESEMISSORA',
    'diplomas[].CODIGOMECIESEMISSORA',
    'diplomas[].CNPJIESEMISSORA',
    'diplomas[].RAZAOSOCIALMANTENEDORA',
    'diplomas[].CNPJMANTENEDORA',
    'diplomas[].*CREDENCIAMENTO*', // credenciamento e recredenciamento (número, tipo, datas, DOU, seção, página)
    '**.IesEmissora.**',
    '**.TermoResponsabilidadeEmissora.**', // inclui AtoDesignacao

    // ---------- Dados do aluno ----------
    'diplomas[].NOMEDIPLOMADO',
    'diplomas[].SEXODIPLOMADO',
    'diplomas[].IDDIPLOMADO',
    'diplomas[].CPFNATURALIDADE',
    'diplomas[].DATANASCIMENTORG',
    'diplomas[].NACIONALIDADEDIPLOMADO',
    'diplomas[].*NATURALIDADE',
    'diplomas[].*RG',
    '**.Aluno.**',
    '**.Filiacao', // pai/mãe: nulo ou lista vazia = erro
    '**.Filiacao[].Genitor.**',

    // ---------- Endereços (instituição, mantenedora e curso) ----------
    'diplomas[].*ENDERECO*',
    'diplomas[].*ENDMANTENEDORA',
    '**.Endereco.*',
    '**.EnderecoCurso.*',

    // ---------- Dados do curso (nome, e-MEC, grau, título, modalidade, autorização, reconhecimento, renovação) ----------
    'diplomas[].*DADOSCURSO',
    'diplomas[].*AUTORIZACAO',
    'diplomas[].*RECONHECIMENTO', // reconhecimento (a renovação está em "avisos")
    '**.DadosCurso.**', // inclui CargaHorariaExigidaAtividadeComplementar

    // ---------- Datas de ingresso, conclusão, colação e expedição ----------
    'diplomas[].DATACONCLUSAOCURSO',
    '**.IngressoCurso.*', // inclui DataConclusao
    '**.Formado.*',

    // ---------- Carga horária ----------
    '**.CargaHorariaCurso.*',
    '**.CargaHorariaCursoIntegralizada.*',
    '**.Disciplina.CargaHoraria[].HoraRelogio',
    '**.CargaHorariaEmHorasRelogio[].HoraRelogio', // estágio

    // ---------- Disciplinas e docentes ----------
    '**.Disciplina.CodigoDisciplina',
    '**.Disciplina.NomeDisciplina',
    '**.Disciplina.Nota',
    '**.Docentes[].Docente.CPF',
    '**.Docentes[].Docente.Nome',

    // ---------- Atividade complementar ----------
    '**.AtividadeComplementar.**',
  ],

  // Só AVISO quando vierem vazios (nem sempre existem). Têm prioridade sobre "obrigatorios".
  avisos: [
    'diplomas[].*RENOVACAO_RECONHECIMENTO', // NUM_, TIPO_ e DATA_RENOVACAO_RECONHECIMENTO
    '**.RenovacaoReconhecimento.*',
    '**.AtividadeComplementar.Descricao',
  ],

  // Nunca validados, mesmo que caiam num padrão acima.
  ignorar: [
    '**.Complemento',
    '**.Polo.**',
    '**.Lattes',
    '**.observacoes',
  ],

  // Textos que a consulta grava quando o dado não existe: nos campos-chave contam como vazio (ERRO).
  textosVazios: ['NOTA NAO ENCONTRADA'],
};
