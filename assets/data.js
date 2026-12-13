// Dados públicos do fluxograma.
window.PLANT = {
  "person": {
    "name": "Luan de Almeida Lourenço",
    "email": "luanalmeidasccp@gmail.com",
    "linkedin": "https://www.linkedin.com/in/luan-de-almeida",
    "github": "https://github.com/luanalourenco0"
  },
  "tour": [
    "TK-101",
    "CR-102",
    "F-001",
    "T-201",
    "R-301",
    "E-401",
    "XV-450",
    "TK-501",
    "TK-505",
    "TK-502",
    "TK-503",
    "TK-504",
    "N-900"
  ],
  "nodes": [
    {
      "tag": "TK-101",
      "kind": "tank",
      "name": "Formação",
      "d": [
        140,
        120
      ],
      "m": [
        100,
        90
      ],
      "service": "Base técnica que abastece a planta inteira.",
      "inputs": "Técnico em Química (ETEC de Suzano, 2015–2017), com um ano como auxiliar de laboratório.",
      "outputs": "Graduação em Engenharia Química em andamento na UFSC. Minha formação orienta como identifico gargalos e pontos de controle.",
      "instruments": "Excel avançado, Power BI, Python e C++ básicos, inglês B2",
      "notes": "Penso em sistemas de IA como penso em uma planta: o que entra, o que sai, onde controlar e onde travar."
    },
    {
      "tag": "CR-102",
      "kind": "control",
      "name": "Liderança",
      "status": "finalizado",
      "d": [
        330,
        120
      ],
      "m": [
        300,
        90
      ],
      "service": "Coordenação de equipes, eventos e parcerias.",
      "inputs": "Presidente da ATEQA (2022), diretor de eventos da ATCTC (2022–2023), assessor de eventos do CONEEQ (2021), trainee da CONAQ Empresa Júnior (2022).",
      "outputs": "Planejamento de eventos, negociação de parcerias e acompanhamento do caixa da associação.",
      "instruments": "Gestão financeira, coordenação de equipes, negociação de parcerias, logística de eventos",
      "notes": "A mesma lógica que uso com agentes: dividir papéis, definir quem aprova e acompanhar o resultado."
    },
    {
      "tag": "F-001",
      "kind": "feed",
      "name": "Problemas reais",
      "d": [
        110,
        430
      ],
      "m": [
        70,
        330
      ],
      "service": "Definição do problema antes da escolha de uma ferramenta.",
      "inputs": "Um processo com etapas repetidas, informação dispersa ou dificuldade de revisão.",
      "outputs": "Problemas com dono, escopo e critério de pronto, que entram na coluna de contexto.",
      "instruments": "Conversa, anotação e uma pergunta: isso dá para automatizar sem perder o controle?",
      "notes": "O objetivo é definir uma entrega pequena que possa ser testada."
    },
    {
      "tag": "T-201",
      "kind": "column",
      "name": "Contexto em Obsidian",
      "status": "diario",
      "d": [
        330,
        430
      ],
      "m": [
        200,
        330
      ],
      "service": "Base de contexto que organiza anotações e decisões entre sessões.",
      "inputs": "Notas autorizadas e registros de decisões, com fonte e estado.",
      "outputs": "Notas com fonte, data e estado, separadas por projeto para reduzir a mistura entre planos e decisões.",
      "instruments": "Obsidian e Markdown",
      "notes": "As notas orientam a recuperação de contexto; o acesso é limitado às fontes autorizadas para cada projeto."
    },
    {
      "tag": "R-301",
      "kind": "reactor",
      "name": "OpenBot · orquestração",
      "status": "diario",
      "d": [
        590,
        430
      ],
      "m": [
        200,
        672
      ],
      "service": "Uma operação multiagente com papéis de coordenação, execução e revisão.",
      "inputs": "Pedidos sob demanda, estado de projeto e critérios de aceite.",
      "outputs": "Repasses com escopo e estado: recebido, executado ou verificado.",
      "instruments": "OpenBot, T3 Code, Git e Obsidian",
      "notes": "Fluxo usado na operação diária. A comunicação direta entre instâncias continua fora da versão em uso.",
      "problem": "Coordenar execução e revisão entre agentes sem tratar um repasse como se fosse uma entrega."
    },
    {
      "tag": "E-401",
      "kind": "exchanger",
      "name": "Revisão cruzada",
      "status": "diario",
      "d": [
        820,
        430
      ],
      "m": [
        200,
        900
      ],
      "service": "Trocador de calor entre modelos: um constrói, outro critica.",
      "inputs": "Um agente implementa em uma branch de trabalho, roda testes e registra o que não foi validado.",
      "outputs": "Outro agente revisa a mudança; correções passam pela mesma checagem antes da integração.",
      "instruments": "T3 Code, Git e testes automatizados",
      "notes": "A revisão é mais útil quando reproduz os critérios de aceite e explicita o que ficou sem evidência."
    },
    {
      "tag": "XV-450",
      "kind": "valve",
      "name": "Intertravamento humano",
      "status": "diario",
      "d": [
        1010,
        430
      ],
      "m": [
        200,
        1086
      ],
      "service": "Válvula que só abre com aprovação explícita: da ação em si ou da regra escrita que a libera.",
      "inputs": "Qualquer ação irreversível ou externa: enviar, publicar, agendar, fazer merge, deploy ou gastar.",
      "outputs": "Ação liberada por aprovação específica ou por uma regra previamente aprovada. Fora desse escopo, a decisão volta para mim.",
      "instruments": "Critérios de aprovação e permissões das ferramentas.",
      "notes": "A revisão técnica não substitui quem toma a decisão de publicar, enviar ou gastar."
    },
    {
      "tag": "TK-501",
      "kind": "tank",
      "name": "Arquitetura RAG",
      "d": [
        1300,
        140
      ],
      "m": [
        110,
        1270
      ],
      "service": "Recuperação de contexto técnico por trechos, com referência à fonte.",
      "problem": "Ao trocar de agente ou sessão, a equipe precisava reexplicar por que uma decisão do projeto foi tomada.",
      "inputs": "Pergunta do agente e documentos autorizados do repositório.",
      "outputs": "Trechos relevantes, fonte e estado da decisão; sinalização de que a resposta não foi encontrada quando falta evidência.",
      "extra": [
        [
          "Implementação",
          "Busca lexical por SQLite FTS5, chamada pelo T3 Code por meio de uma ferramenta MCP."
        ],
        [
          "Avaliação",
          "No piloto isolado do Shape, os 20 casos de busca definidos passaram após um ajuste lexical. É um conjunto interno, não um benchmark geral."
        ]
      ],
      "instruments": "SQLite FTS5, MCP, Markdown e T3 Code",
      "notes": "Piloto ativo no Shape. A busca se limita à documentação autorizada do repositório.",
      "status": "diario"
    },
    {
      "tag": "TK-505",
      "kind": "tank",
      "name": "Shape",
      "status": "desenvolvimento",
      "d": [
        1300,
        710
      ],
      "m": [
        110,
        1750
      ],
      "service": "Desenvolvo o Shape, um app para registrar treinos e refeições e acompanhar a evolução.",
      "problem": "Registrar treino e alimentação no meio da rotina sem preencher uma planilha na mão.",
      "inputs": "Treinos e refeições registrados diretamente na interface do aplicativo.",
      "outputs": "Histórico de treino e alimentação. O MVP roda como PWA sobre uma base própria em SQLite.",
      "extra": [
        [
          "Contribuição",
          "Desenvolvo a interface e o fluxo de registro do MVP em um projeto colaborativo."
        ],
        [
          "Contexto técnico",
          "Busca por MCP no T3 para recuperar decisões do repositório."
        ]
      ],
      "instruments": "JavaScript, PWA e SQLite",
      "notes": "Em evolução. O repositório público documenta o projeto colaborativo.",
      "repo": "https://github.com/brenobmoreira/academy-monitoring-bot"
    },
    {
      "tag": "TK-502",
      "kind": "tank",
      "name": "T3 Code",
      "status": "diario",
      "d": [
        1480,
        300
      ],
      "m": [
        290,
        1270
      ],
      "service": "Ambiente de desenvolvimento multiagente para implementar e revisar mudanças.",
      "inputs": "Escopo, decisões técnicas e critérios de aceite.",
      "outputs": "Mudanças revisáveis, evidências dos testes e registro dos cenários que ainda não foram verificados.",
      "instruments": "T3 Code, Git, testes automatizados e MCP",
      "notes": "Uso o T3 para desenvolvimento, em separado da operação rotineira no OpenBot.",
      "problem": "Trocar de modelo ou sessão sem perder o que já foi decidido nem misturar implementação com revisão."
    },
    {
      "tag": "TK-503",
      "kind": "tank",
      "name": "Mascot Launch Film",
      "status": "finalizado",
      "d": [
        1300,
        400
      ],
      "m": [
        110,
        1510
      ],
      "service": "Skill pública para vídeos curtos de lançamento guiados por um mascote.",
      "inputs": "Mascote e roteiro de apresentação.",
      "outputs": "Estrutura programática para um filme de produto com cerca de dez segundos.",
      "instruments": "HyperFrames, GSAP e HTML",
      "notes": "Código disponível publicamente no GitHub.",
      "problem": "Reaproveitar o mesmo processo criativo sem refazer manualmente a animação de cada vídeo.",
      "repo": "https://github.com/luanalourenco0/mascot-launch-film"
    },
    {
      "tag": "TK-504",
      "kind": "tank",
      "name": "Validação técnica",
      "status": "diario",
      "d": [
        1480,
        560
      ],
      "m": [
        290,
        1510
      ],
      "service": "Prática transversal: testar o resultado e documentar o que não se sabe.",
      "inputs": "Mudança proposta, critérios de aceite e referências.",
      "outputs": "Evidências verificáveis e limites do que os testes cobrem.",
      "instruments": "Git, revisão por pares e testes automatizados",
      "notes": "O uso de agentes muda a execução, mas não elimina a necessidade de evidência."
    },
    {
      "tag": "N-900",
      "kind": "outlet",
      "name": "Fale comigo",
      "d": [
        1010,
        640
      ],
      "m": [
        200,
        1940
      ],
      "service": "Contato profissional.",
      "inputs": "Uma vaga, um problema de negócio ou uma ideia para automatizar.",
      "outputs": "Uma conversa. Respondo por e-mail ou LinkedIn.",
      "instruments": "contact",
      "notes": "Busco estágio em IA aplicada e automação de processos."
    }
  ],
  "pipes": [
    {
      "from": "TK-101",
      "to": "T-201",
      "type": "utility",
      "d": {
        "route": "vhv",
        "mid": 250
      },
      "m": {
        "route": "vhv",
        "mid": 190
      }
    },
    {
      "from": "CR-102",
      "to": "T-201",
      "type": "utility",
      "d": {
        "route": "v"
      },
      "m": {
        "route": "vhv",
        "mid": 190
      }
    },
    {
      "from": "CR-102",
      "to": "R-301",
      "type": "signal",
      "d": {
        "route": "hv"
      },
      "m": {
        "pts": [
          [
            300,
            90
          ],
          [
            370,
            90
          ],
          [
            370,
            632
          ],
          [
            262,
            632
          ]
        ]
      }
    },
    {
      "from": "F-001",
      "to": "T-201",
      "type": "process",
      "d": {
        "route": "h"
      },
      "m": {
        "route": "h"
      }
    },
    {
      "from": "T-201",
      "to": "R-301",
      "type": "process",
      "d": {
        "route": "h"
      },
      "m": {
        "route": "v"
      }
    },
    {
      "from": "R-301",
      "to": "E-401",
      "type": "process",
      "d": {
        "route": "h"
      },
      "m": {
        "route": "v"
      }
    },
    {
      "from": "E-401",
      "to": "R-301",
      "type": "recycle",
      "label": "reciclo de correções",
      "d": {
        "pts": [
          [
            820,
            430
          ],
          [
            820,
            300
          ],
          [
            630,
            300
          ],
          [
            630,
            430
          ]
        ]
      },
      "m": {
        "pts": [
          [
            200,
            900
          ],
          [
            40,
            900
          ],
          [
            40,
            672
          ],
          [
            138,
            672
          ]
        ]
      }
    },
    {
      "from": "E-401",
      "to": "XV-450",
      "type": "process",
      "d": {
        "route": "h"
      },
      "m": {
        "route": "v"
      }
    },
    {
      "from": "XV-450",
      "to": "N-900",
      "type": "process",
      "d": {
        "route": "v"
      },
      "m": {
        "route": "v"
      }
    },
    {
      "from": "XV-450",
      "to": "TK-501",
      "type": "process",
      "d": {
        "route": "hvh",
        "mid": 1160
      },
      "m": {
        "trunk": 20,
        "split": 1190
      }
    },
    {
      "from": "XV-450",
      "to": "TK-502",
      "type": "process",
      "d": {
        "route": "hvh",
        "mid": 1160
      },
      "m": {
        "trunk": 380,
        "split": 1190
      }
    },
    {
      "from": "XV-450",
      "to": "TK-503",
      "type": "process",
      "d": {
        "route": "hvh",
        "mid": 1160
      },
      "m": {
        "trunk": 20,
        "split": 1190
      }
    },
    {
      "from": "XV-450",
      "to": "TK-504",
      "type": "process",
      "d": {
        "route": "hvh",
        "mid": 1160
      },
      "m": {
        "trunk": 380,
        "split": 1190
      }
    },
    {
      "from": "XV-450",
      "to": "TK-505",
      "type": "process",
      "d": {
        "route": "hvh",
        "mid": 1160
      },
      "m": {
        "trunk": 20,
        "split": 1190
      }
    }
  ],
  "gauges": [
    {
      "letters": "OP",
      "value": "01",
      "label": "coordenação por pedido"
    },
    {
      "letters": "QA",
      "value": "02",
      "label": "execução e revisão separadas"
    },
    {
      "letters": "OK",
      "value": "01",
      "label": "humano com a palavra final"
    }
  ]
};
