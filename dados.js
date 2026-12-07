// ============================================================================
// ARQUIVO DE DADOS BILÍNGUE (PT / EN): MARINA CASTELLO BRANCO BASTOS
// ============================================================================
// Regra de Integridade Científica e Curricular:
// Todos os dados, datas, vínculos, publicações, projetos e apresentações abaixo
// correspondem exclusivamente aos currículos oficiais (Lattes atualizado em
// 06/12/2026 e LinkedIn) e às referências verificadas no PubMed e Crossref
// (armazenadas em "referencias.bib" e "artigos/").
// Em divergências de período entre Lattes e LinkedIn, prevalecem as datas do Lattes.
// ============================================================================

const DADOS_SITE = {
  // --------------------------------------------------------------------------
  // 1. DADOS COMPARTILHADOS (FONTE ÚNICA DE VERDADE — INDEPENDENTE DE IDIOMA)
  // --------------------------------------------------------------------------
  shared: {
    nome: "Marina Castello Branco Bastos",
    nomeCurto: "Marina Bastos",
    nomeCitacao: "BASTOS, M. C. B.",
    handle: "@marinabastosmed",
    foto: "https://github.com/marinacbbastos.png",
    atualizacaoLattes: "06/12/2026",
    links: {
      email: "mailto:marinabastosmed@gmail.com",
      emailTexto: "marinabastosmed@gmail.com",
      lattes: "http://lattes.cnpq.br/0260846804894564",
      orcid: "https://orcid.org/0009-0008-3357-5237",
      linkedin: "https://www.linkedin.com/in/marina-castello-branco-bastos-a1334a177/",
      instagram: "https://www.instagram.com/marinabastosmed",
      tiktok: "https://www.tiktok.com/@marinabastosmed?_r=1&_t=ZS-9BLOuofepfy",
      youtube: "https://www.youtube.com/@marinabastosmed",
      github: "https://github.com/marinacbbastos",
      bibtex: "referencias.bib",
      linktree: "links.html",
      midiaKit: "midia-kit.html",
      medcof: "https://embaixadores.medcof.com.br?embaixador=mnt",
      metaAnalysisAcademy: "https://m.metaanalysisacademy.com/marina3"
    },

    // Metadados verificados das publicações (compartilhados entre PT e EN)
    artigosMeta: {
      "oliveira-2026-ct-fluoroscopy-esophageal-perforation": {
        id: "oliveira-2026-ct-fluoroscopy-esophageal-perforation",
        titulo: "CT for Detection, Fluoroscopy for Confirmation: A Meta-Analysis of Imaging in Suspected Esophageal Perforation",
        ano: 2026,
        veiculoCurto: "The American Surgeon (SAGE Journals)",
        doi: "10.1177/00031348261472868",
        pmid: "42528088",
        autores: "Rachid Eduardo Noleto da Nobrega Oliveira, MD, MS; Lucas Monteiro Delgado; Leonardo Braga Gonçalves, MD; Marina Castello Branco Bastos; Felipe S. Passos, MD; Isabella Faria, MD; Roman Petrov, MD",
        linkExterno: "https://doi.org/10.1177/00031348261472868",
        linkPubmed: "https://pubmed.ncbi.nlm.nih.gov/42528088/",
        arquivoPdf: "artigos/da-nobrega-oliveira-et-al-2026-ct-for-detection-fluoroscopy-for-confirmation-a-meta-analysis-of-imaging-in-suspected (1).pdf",
        chaveBibtex: "Oliveira2026CTFluoroscopy",
        citacao: "da Nobrega Oliveira REN, Delgado LM, Gonçalves LB, Bastos MCB, Passos FS, Faria I, Petrov R. CT for Detection, Fluoroscopy for Confirmation: A Meta-Analysis of Imaging in Suspected Esophageal Perforation. The American Surgeon. 2026;0(0):1-10. doi:10.1177/00031348261472868. PMID: 42528088."
      },
      "bastos-2026-active-smoking-sporadic-als": {
        id: "bastos-2026-active-smoking-sporadic-als",
        titulo: "The potential association between active smoking and sporadic ALS: a Systematic Review and Meta-Analysis",
        ano: 2026,
        veiculoCurto: "Arquivos de Neuro-Psiquiatria · XXXII CBN",
        doi: "10.65034/anpabstract_cbn260252",
        pmid: null,
        autores: "Marina Castello Branco Bastos; Arthur Morato Moreira Fonseca; Victor Theodoro Silva Sampaio; Brenno Augustus Alves dos Santos; Victor Gonçalves Soares; Ocílio Ribeiro Gonçalves; Luciano Rivaroli; Kelson James Silva de Almeida",
        linkRevista: "https://www.arquivosdeneuropsiquiatria.org/article/the-potential-association-between-active-smoking-and-sporadic-als-a-systematic-review-and-meta-analysis/",
        linkExterno: "https://doi.org/10.65034/anpabstract_cbn260252",
        arquivoPdf: null,
        chaveBibtex: "Bastos2026SmokingALS",
        citacao: "Bastos MCB, Fonseca AMM, Sampaio VTS, Santos BAA, Soares VG, Gonçalves OR, Rivaroli L, Almeida KJS. The potential association between active smoking and sporadic ALS: a Systematic Review and Meta-Analysis. Arquivos de Neuro-Psiquiatria (Suplemento XXXII Congresso Brasileiro de Neurologia). 2026;84:S0252. doi:10.65034/anpabstract_cbn260252."
      }
    }
  },

  // --------------------------------------------------------------------------
  // 2. CONTEÚDO BILÍNGUE SINCRONIZADO (PT PADRÃO / EN ESPELHADO)
  // --------------------------------------------------------------------------
  i18n: {
    pt: {
      htmlLang: "pt-BR",
      meta: {
        title: "Marina Castello Branco Bastos | Medicina & Pesquisa Clínica",
        description: "Portfólio acadêmico, currículo e produção científica de Marina Castello Branco Bastos — Estudante de Medicina (UFSJ), pesquisa clínica, bioestatística e Medicina Baseada em Evidências."
      },
      nav: {
        role: "Medicina & Pesquisa",
        overview: "Visão Geral",
        cv: "Currículo",
        links: "Links",
        langAria: "Alternar idioma entre Português e Inglês"
      },
      hero: {
        kicker: "UFSJ · São João del-Rei & Belo Horizonte, MG",
        positioning: "Estudante de Medicina do 8º período na UFSJ • Pesquisa Clínica, Bioestatística e Medicina Baseada em Evidências",
        bio: "Atuo na interseção entre síntese de evidências (revisões sistemáticas, meta-análises e estudos ecológicos) e extensão comunitária no SUS, com interesse em Neurologia Clínica, Psiquiatria e Geriatria.",
        interests: [
          "Neurologia Clínica",
          "Psiquiatria",
          "Geriatria",
          "Meta-Análises",
          "Epidemiologia"
        ],
        btnPrint: "Baixar / Imprimir Currículo",
        btnContact: "Contato",
        quickLinks: {
          lattes: "Lattes",
          orcid: "ORCID",
          linkedin: "LinkedIn",
          links: "Links"
        }
      },
      bento: {
        divulgacao: {
          kicker: "Divulgação Científica",
          title: "@marinabastosmed",
          description: "Projeto autoral de comunicação científica sobre Medicina Baseada em Evidências, bioestatística e leitura crítica de artigos para estudantes de Medicina, residentes e pesquisadores.",
          channels: ["Instagram", "TikTok", "YouTube"],
          ctaMediaKit: "Abrir Mídia Kit",
          ctaInstagram: "Ver perfil"
        },
        pesquisa: {
          kicker: "Pesquisa & Produção Científica",
          title: "Destaques selecionados",
          viewAll: "Ver histórico de pesquisa",
          items: [
            {
              articleId: "oliveira-2026-ct-fluoroscopy-esophageal-perforation",
              tag: "ARTIGO ORIGINAL · JUL 2026",
              role: "Coautora",
              title: "CT for Detection, Fluoroscopy for Confirmation: A Meta-Analysis of Imaging in Suspected Esophageal Perforation",
              venue: "The American Surgeon™ (SAGE Journals) · PMID 42528088",
              impact: "Meta-análise bivariada (439 pacientes) definindo o papel sequencial da CTE na triagem e da esofagografia fluoroscópica na confirmação diagnóstica.",
              actionLabel: "Ler síntese & PDF"
            },
            {
              articleId: "bastos-2026-active-smoking-sporadic-als",
              tag: "PRIMEIRA AUTORA · OUT 2026",
              role: "Primeira Autora",
              title: "The potential association between active smoking and sporadic ALS: a Systematic Review and Meta-Analysis",
              venue: "XXXII Congresso Brasileiro de Neurologia · Arquivos de Neuro-Psiquiatria",
              impact: "Revisão sistemática e meta-análise de 12 estudos (caso-controle e Randomização Mendeliana) apresentada como pôster no Rio de Janeiro.",
              actionLabel: "Ler síntese & citação"
            },
            {
              articleId: null,
              timelineFilter: "research",
              tag: "CONGRESSOS · 2025",
              role: "Coautora · 3 trabalhos",
              title: "Estudos Epidemiológicos e Ecológicos em Saúde Pública no Brasil (SUS)",
              venue: "Séries temporais (2013–2023) · Apresentações em Congressos",
              impact: "Sazonalidade de óbitos por tromboembolismo venoso no Brasil e perfil epidemiológico/mortalidade regional por sífilis adquirida.",
              actionLabel: "Ver no Currículo"
            }
          ]
        },
        extensaoEnsino: {
          kicker: "Liderança, Extensão & Ensino",
          title: "Frentes de maior impacto",
          viewAll: "Ver trajetória completa",
          pillars: [
            {
              period: "ABR 2025 – ATUAL",
              title: "QualiRenal · Extensão em Nefrologia (UFSJ)",
              summary: "Bolsista e coordenadora de equipe com 12 estudantes em intervenções semanais para pacientes com DRC. Prêmio de extensão universitária do projeto QualiRenal na UFSJ."
            },
            {
              period: "2026 · INOVAÇÃO",
              title: "Aplicativo Acolhe · Saúde Emocional na Medicina",
              summary: "Cocriadora e primeira autora do aplicativo Acolhe, voltado à saúde emocional de estudantes de Medicina (Produção Técnica e Inovação no Lattes)."
            },
            {
              period: "2024",
              title: "Projeto Coração Feliz · Cardiologia Pediátrica (UFSJ)",
              summary: "Fundadora e coordenadora de projeto comunitário voltado à educação em saúde cardiovascular pediátrica e apoio a famílias de crianças com cardiopatia congênita."
            },
            {
              period: "2023 – 2024 · LEI 6.102/2024",
              title: "Fortalecimento do Pré-Natal na Atenção Básica",
              summary: "Central unificada de marcação construída na extensão PROEX/UFSJ e incorporada como política pública permanente pela Lei Municipal nº 6.102/2024."
            },
            {
              period: "2023 – 2026",
              title: "Monitorias, Ligas & Comissões de Congressos",
              summary: "Monitora de TI & Metodologia de Pesquisa e bolsista em Anatomofisiologia II (UFSJ); Representante UFSJ na SAMMG, Secretária-Geral da LACOR e comissões como o ABN Summit Sudeste."
            }
          ]
        },
        parcerias: {
          kicker: "Atuação & Parcerias",
          title: "Educação médica e formação em pesquisa",
          items: [
            {
              org: "Meta-Analysis Academy",
              period: "JUL 2025 – ATUAL",
              role: "Representante Local e Influenciadora",
              description: "Representação local promovendo capacitação prática em revisões sistemáticas e meta-análises entre estudantes de Medicina, além de produção de conteúdo sobre Medicina Baseada em Evidências e metodologia científica.",
              badge: "Pesquisa & MBE",
              ctaLabel: "Lista de espera",
              urlKey: "metaAnalysisAcademy"
            },
            {
              org: "Grupo MedCof",
              period: "OUT 2025 – ATUAL",
              role: "Embaixadora",
              description: "Representação institucional no campus entre estudantes de Medicina, gravação de vídeos em estúdio e criação de conteúdo educativo voltado ao raciocínio clínico e Residência Médica.",
              badge: "Cupom: MARINABASTOS",
              ctaLabel: "Conhecer MedCof",
              urlKey: "medcof"
            }
          ]
        },
        compacto: {
          kicker: "Síntese Curricular",
          education: {
            label: "Formação & Afiliações",
            lines: [
              "Medicina · UFSJ (2023–2028 · 8º período)",
              "Membro Acadêmica · ABN & SBN (2026–Atual)",
              "Ensino Médio no Brasil (CSA) e Portugal · Intercâmbio na Austrália"
            ]
          },
          awards: {
            label: "Prêmios & Reconhecimentos",
            items: [
              "Prêmio de extensão universitária — QualiRenal (UFSJ)",
              "Lei Municipal nº 6.102/2024 — Pré-Natal no SUS",
              "Primeira Autora — XXXII CBN (ABN, 2026)",
              "Inovação / Software — Aplicativo Acolhe (2026)"
            ]
          },
          tools: {
            label: "Ferramentas & Métodos",
            chips: [
              "R (Meta-Análise)",
              "Bioestatística",
              "PRISMA & Cochrane",
              "Rayyan",
              "Séries Temporais / SUS",
              "RoB 2 & QUADAS-2"
            ]
          },
          languages: {
            label: "Idiomas",
            items: [
              { name: "Português", level: "Nativo" },
              { name: "Inglês", level: "Fluente" },
              { name: "Espanhol", level: "Intermediário" },
              { name: "Alemão", level: "Básico" }
            ]
          }
        }
      },
      curriculo: {
        kicker: "Trajetória Curada",
        title: "Currículo & Linha do Tempo",
        subtitle: "Marcos principais em ordem cronológica reversa (atividades em andamento no topo), consolidados a partir do Lattes e LinkedIn.",
        btnPrint: "Baixar / Imprimir Currículo",
        countSingular: "marco exibido",
        countPlural: "marcos exibidos",
        groupCurrent: "Em andamento",
        groupCompleted: "Marcos concluídos",
        filters: [
          { key: "all", label: "Todos" },
          { key: "research", label: "Pesquisa" },
          { key: "extension", label: "Extensão & Liderança" },
          { key: "teaching", label: "Ensino" },
          { key: "awards", label: "Prêmios & Congressos" }
        ],
        categoryLabels: {
          research: "Pesquisa",
          extension: "Extensão & Liderança",
          teaching: "Ensino",
          awards: "Prêmios & Congressos"
        },
        items: [
          // --- EM ANDAMENTO (ATUAIS NO TOPO) ---
          {
            id: "abn-sbn-2026",
            current: true,
            period: "MAR 2026 – ATUAL",
            title: "Membro Acadêmica — Neurologia e Nefrologia",
            institution: "Academia Brasileira de Neurologia (ABN) & Sociedade Brasileira de Nefrologia (SBN)",
            categories: ["extension"],
            impact: "Participação institucional nas sociedades nacionais de Neurologia e Nefrologia, alinhada à atuação em pesquisa clínica e extensão em doença renal crônica."
          },
          {
            id: "medcof-2025",
            current: true,
            period: "OUT 2025 – ATUAL",
            title: "Embaixadora",
            institution: "Grupo MedCof",
            categories: ["extension"],
            impact: "Representação da marca no campus entre estudantes de Medicina, gravação de vídeos em estúdio e produção de conteúdo educativo para redes sociais.",
            details: [
              "Atuação voltada à divulgação de metodologias ativas de estudo, raciocínio clínico e preparação para provas de Residência Médica.",
              "Cupom oficial de embaixadora: MARINABASTOS."
            ],
            externalUrlKey: "medcof",
            externalUrlLabel: "Acessar página de embaixadora"
          },
          {
            id: "meta-analysis-academy-2025",
            current: true,
            period: "JUL 2025 – ATUAL",
            title: "Representante Local e Influenciadora",
            institution: "Meta-Analysis Academy",
            categories: ["research"],
            impact: "Representação local promovendo capacitação em revisões sistemáticas e meta-análises entre estudantes de Medicina e produção de conteúdo sobre Medicina Baseada em Evidências.",
            details: [
              "Divulgação de métodos de síntese de evidências, análise crítica de literatura e fluxos de revisão sistemática (PRISMA, Cochrane, Rayyan e R).",
              "Articulação com acadêmicos interessados em ingressar em grupos colaborativos de pesquisa clínica."
            ],
            externalUrlKey: "metaAnalysisAcademy",
            externalUrlLabel: "Acessar Meta-Analysis Academy"
          },
          {
            id: "qualirenal-2025",
            current: true,
            period: "ABR 2025 – ATUAL",
            title: "Bolsista de Extensão & Coordenadora de Equipe — Projeto QualiRenal",
            institution: "Universidade Federal de São João del-Rei (UFSJ) · Extensão em Nefrologia",
            categories: ["extension", "awards"],
            impact: "Coordena equipe de 12 estudantes de Medicina em intervenções semanais para qualidade de vida de pacientes com doença renal crônica; projeto laureado com o Prêmio de extensão universitária do projeto QualiRenal na UFSJ.",
            details: [
              "Orientação: Profa. Jacqueline Tibúrcio (UFSJ).",
              "Gestão logística, cronograma de intervenções semanais e interlocução entre docentes, equipe discente e serviço clínico.",
              "Reconhecimento: Prêmio de extensão universitária do projeto QualiRenal na UFSJ."
            ]
          },
          {
            id: "medicina-ufsj-2023",
            current: true,
            period: "MAR 2023 – ATUAL",
            title: "Graduação em Medicina (8º Período · previsão Dez 2028)",
            institution: "Universidade Federal de São João del-Rei (UFSJ) · Campus Dom Bosco",
            categories: ["teaching"],
            impact: "Formação médica em regime de dedicação exclusiva, com direcionamento em Neurologia Clínica, Psiquiatria, Geriatria, Bioestatística e Medicina Baseada em Evidências.",
            details: [
              "Atuou também como representante de turma durante a graduação.",
              "Formação escolar anterior no Colégio Santo Antônio (BH), dois anos de Ensino Médio em Portugal (Escola Secundária Quinta das Palmeiras e Gafanha da Nazaré) e intercâmbio no Gold Coast Learning Centre (Austrália)."
            ]
          },

          // --- MARCOS CONCLUÍDOS (MAIS RECENTE -> MAIS ANTIGO) ---
          {
            id: "cbn-als-2026",
            current: false,
            period: "OUT 2026",
            title: "Primeira Autora (Pôster & Resumo) — Tabagismo Ativo e ELA Esporádica",
            institution: "XXXII Congresso Brasileiro de Neurologia · Arquivos de Neuro-Psiquiatria",
            categories: ["research", "awards"],
            impact: "Revisão sistemática e meta-análise (12 estudos; OR 1,03; IC 95%: 0,78–1,37) apresentada no Rio de Janeiro e publicada no suplemento oficial da ABN (v. 84, p. S0252).",
            details: [
              "Protocolo PROSPERO #CRD42025603657, seguindo diretrizes PRISMA 2020 e Cochrane (8 estudos caso-controle + 4 de Randomização Mendeliana).",
              "DOI verificado no Crossref: 10.65034/anpabstract_cbn260252."
            ],
            articleId: "bastos-2026-active-smoking-sporadic-als"
          },
          {
            id: "american-surgeon-2026",
            current: false,
            period: "JUL 2026",
            title: "Coautora de Artigo Original — Meta-Análise em Perfuração Esofágica",
            institution: "The American Surgeon™ (SAGE Journals)",
            categories: ["research"],
            impact: "Meta-análise de acurácia diagnóstica (439 pacientes; 4 estudos pareados) comparando CTE na triagem inicial e esofagografia fluoroscópica na confirmação diagnóstica.",
            details: [
              "Resultados principais: CTE com sensibilidade bivariada de 81,8% e FE com especificidade de 98,4%, VPP de 93,9% e AUC de 0,978 vs. 0,911 (P = 0,013).",
              "Indexado no PubMed (PMID: 42528088) e Crossref (DOI: 10.1177/00031348261472868)."
            ],
            articleId: "oliveira-2026-ct-fluoroscopy-esophageal-perforation"
          },
          {
            id: "abn-summit-2026",
            current: false,
            period: "MAI 2026",
            title: "Monitora de Comissão Organizadora — ABN Summit Sudeste 2026",
            institution: "Academia Brasileira de Neurologia (AMMG · Belo Horizonte, MG)",
            categories: ["awards", "extension"],
            impact: "Integrou a comissão organizadora do encontro regional Sudeste da ABN (15–16 de maio de 2026, carga horária de 17 h)."
          },
          {
            id: "app-acolhe-2026",
            current: false,
            period: "2026",
            title: "Cocriadora e Primeira Autora — Aplicativo Acolhe",
            institution: "Produção Técnica & Inovação · UFSJ",
            categories: ["extension"],
            impact: "Desenvolvimento do aplicativo Acolhe voltado à saúde emocional de estudantes de Medicina, registrado no Lattes em Produção Técnica e Inovação.",
            details: [
              "Autores (Lattes): BASTOS, M. C. B.; SILVA, T. L.; LIMA, G. M. L.; REIS, A. V.; SILVA, H. A."
            ]
          },
          {
            id: "transformando-historias-2026",
            current: false,
            period: "ABR 2024 – MAR 2026",
            title: "Extensionista em Saúde Mental — Programa Transformando Histórias",
            institution: "UBS do Tejuco · Departamento de Medicina (DEMED/UFSJ)",
            categories: ["extension"],
            impact: "Cofacilitação de terapia grupal semanal para pacientes psicóticos e em sofrimento psíquico, articulando teoria junguiana, arteterapia e Reforma Psiquiátrica.",
            details: [
              "Período oficial (Lattes): 01/04/2024 a 31/03/2026 (participação voluntária).",
              "Coordenação: Prof. Dr. Paulo Maurício de Oliveira Vieira (DEMED/UFSJ).",
              "Metodologia inspirada em Nise da Silveira, integrando arteterapia, ressignificação de narrativas de contos de fadas e uso terapêutico de psicofármacos."
            ]
          },
          {
            id: "monitoria-ti-metodologia-2026",
            current: false,
            period: "AGO 2025 – JAN 2026",
            title: "Monitora — Tecnologia da Informação e Metodologia de Pesquisa",
            institution: "Curso de Medicina · UFSJ",
            categories: ["teaching"],
            impact: "Apoio docente na elaboração de materiais didáticos para o 2º ano de Medicina e orientação de acadêmicos na estruturação de protocolos de pesquisa."
          },
          {
            id: "sammg-congressos-2025",
            current: false,
            period: "2024 – 2025",
            title: "Representante da UFSJ & Comissões Organizadoras de Congressos",
            institution: "Sociedade de Acadêmicos de Medicina de Minas Gerais (SAMMG / AMMG)",
            categories: ["extension", "awards"],
            impact: "Representação institucional na Comissão de Assuntos do Interior e organização de 5 grandes congressos médicos estaduais e nacionais.",
            details: [
              "XIV Congresso SAMMG — Revolução Médica, Tecnologia e o Amanhã da Medicina (Nov 2025, AMMG, 30 h).",
              "III Congresso Mineiro de Esclerose Múltipla e Neuromielite Óptica (2025).",
              "13º Congresso SAMMG — Entre Serras e Ciência (2024, maior congresso acadêmico de Medicina de MG).",
              "5ª Jornada de Urgências e Emergências da SAMMG (Ago–Set 2024).",
              "5º Congresso Interdisciplinar da Área Médica — 5º CIAM (Mar–Nov 2024)."
            ]
          },
          {
            id: "epidemiologia-congressos-2025",
            current: false,
            period: "2025",
            title: "Coautora de 3 Estudos Epidemiológicos e Ecológicos em Congressos",
            institution: "Apresentações Científicas em Congressos Nacionais",
            categories: ["research", "awards"],
            impact: "Análises de séries temporais e perfil epidemiológico no Brasil sobre mortalidade por tromboembolismo venoso e sífilis adquirida.",
            details: [
              "ROSÁRIO, N. M. L.; BASTOS, M. C. B.; SAD, D. M. P. S. — Sazonalidade de óbitos por tromboembolismo venoso no Brasil: estudo ecológico de séries temporais (2013–2023).",
              "BRAGA, L. A.; MENDES, J. C.; LIMA, G. M. L.; BASTOS, M. C. B.; GONÇALO, V. A.; BASTOS, F. M. — Perfil epidemiológico da sífilis adquirida na população idosa no Brasil entre 2019 e 2023.",
              "MENDES, J. C.; BRAGA, L. A.; LIMA, G. M. L.; BASTOS, M. C. B.; GONÇALO, V. A.; LINDOSO, A. G. A. — Aumento dos óbitos por agravo de sífilis adquirida no Brasil entre 2018 e 2023: uma análise regional."
            ]
          },
          {
            id: "ic-dm1-2025",
            current: false,
            period: "SET 2024 – AGO 2025",
            title: "Iniciação Científica Voluntária — Aleitamento Materno e Diabetes Tipo 1",
            institution: "Universidade Federal de São João del-Rei (UFSJ)",
            categories: ["research"],
            impact: "Coleta de dados em campo e análise estatística descritiva do perfil alimentar de crianças e adolescentes com e sem DM1 no SUS de São João del-Rei.",
            details: [
              "Título: Perfil alimentar de crianças e adolescentes com e sem diabetes mellitus do tipo 1 no Sistema Único de Saúde de São João del-Rei: um estudo estatístico descritivo.",
              "Orientação: Profa. Luciane Teixeira Passos Giarola (UFSJ).",
              "Trabalho inscrito no XXXII Seminário de Iniciação Científica do XXIII Congresso de Produção Científica e Acadêmica da UFSJ (2026)."
            ]
          },
          {
            id: "monitoria-anatomofisio-2025",
            current: false,
            period: "NOV 2024 – FEV 2025",
            title: "Monitora Remunerada (Bolsista · 20 h/sem) — Anatomofisiologia II",
            institution: "Curso de Educação Física · UFSJ",
            categories: ["teaching"],
            impact: "Monitoria bolsista nos sistemas cardiovascular, respiratório, renal/geniturinário e digestório sob orientação da Profa. Erika Alvarenga.",
            details: [
              "Vigência oficial da bolsa (Lattes): 07/11/2024 a 26/02/2025, com carga horária de 20 horas semanais."
            ]
          },
          {
            id: "coracao-feliz-2024",
            current: false,
            period: "2024",
            title: "Fundadora e Coordenadora — Projeto de Extensão Coração Feliz",
            institution: "Universidade Federal de São João del-Rei (UFSJ)",
            categories: ["extension"],
            impact: "Idealização e coordenação de projeto comunitário voltado à educação em saúde cardiovascular pediátrica e apoio a pais de crianças com cardiopatia congênita.",
            details: [
              "Integrantes (Lattes): Marina Castello Branco Bastos (Coordenadora), Arthur Morato Moreira Fonseca e Mylvia David Chiaradia de Resende."
            ]
          },
          {
            id: "lan-2024",
            current: false,
            period: "SET 2023 – SET 2024",
            title: "Ligante — Liga Acadêmica de Neurologia (LAN)",
            institution: "Universidade Federal de São João del-Rei (UFSJ)",
            categories: ["extension"],
            impact: "Participação em discussões clínicas, atividades de extensão e seminários voltados à neurologia acadêmica."
          },
          {
            id: "neurociencia-exp-2024",
            current: false,
            period: "AGO 2023 – JUL 2024",
            title: "Iniciação Científica — Neurociência Experimental (2 projetos)",
            institution: "Laboratório de Reabilitação · DEMED / CDB-UFSJ",
            categories: ["research"],
            impact: "Atuação em dois projetos com modelos murinos (doença de Alzheimer/vitamina B12 + exercício resistido e consciência auditiva), sob orientação da Profa. Dra. Liliam Midori Ide.",
            details: [
              "Projeto 1 (Fev–Jul 2024 · 86 h): Efeito da vitamina B12 na memória de ratos com doença de Alzheimer associada ao exercício físico resistido progressivo — treinamento animal, testes comportamentais, neurocirurgia estereotáxica e coleta biológica.",
              "Projeto 2 (Ago 2023–Fev 2024 · 40 h): Modelo experimental de relato não verbal de consciência auditiva em espécimes de Rattus norvegicus."
            ]
          },
          {
            id: "prenatal-lei-2024",
            current: false,
            period: "AGO 2023 – MAR 2024",
            title: "Extensão & Política Pública — Fortalecimento do Pré-Natal na Atenção Básica",
            institution: "PROEX/UFSJ · Secretaria Municipal de Saúde de São João del-Rei",
            categories: ["extension", "awards"],
            impact: "Rodas de conversa com gestantes e implantação da Central Unificada de Marcação de Pré-Natal, incorporada como política pública pela Lei Municipal nº 6.102/2024.",
            details: [
              "Coordenação: Profa. Esther Daibert Angelo Manfrini (Edital PROEX 007/2022).",
              "A Lei Municipal nº 6.102/2024 de São João del-Rei determinou a continuidade permanente do agendamento centralizado criado pela iniciativa da UFSJ (destacado no Lattes em Extensão e Inovação)."
            ]
          },
          {
            id: "lacor-2023",
            current: false,
            period: "AGO 2023 – DEZ 2023",
            title: "Secretária-Geral — Liga Acadêmica do Coração (LACOR)",
            institution: "Universidade Federal de São João del-Rei (UFSJ)",
            categories: ["extension"],
            impact: "Diretoria responsável pela gestão administrativa, tesouraria, auditoria financeira e planejamento de eventos científicos da liga (ligante desde Abr 2023)."
          }
        ]
      },
      artigos: {
        "oliveira-2026-ct-fluoroscopy-esophageal-perforation": {
          categoria: "Meta-Análise & Revisão Sistemática",
          data: "Jul 2026",
          tempoLeitura: "Artigo Original (10 págs.)",
          resumo: "Nesta revisão sistemática e meta-análise com 439 pacientes (4 estudos retrospectivos), avaliamos e comparamos o desempenho diagnóstico da esofagografia fluoroscópica (FE) e da esofagografia por tomografia computadorizada (CTE) em adultos com suspeita de perfuração esofágica. A CTE se destacou na avaliação inicial de triagem (sensibilidade bivariada de 81,8%), enquanto a FE demonstrou maior poder confirmatório (especificidade de 98,4%, VPP de 93,9%, PLR de 43,3 e AUC de 0,978 vs. 0,911; P = 0,013).",
          palavrasChave: [
            "Esophageal Perforation",
            "Computed Tomography (CTE)",
            "Fluoroscopic Esophagography (FE)",
            "Diagnostic Accuracy",
            "Meta-Analysis",
            "PMID: 42528088"
          ],
          conteudo: `
            <h3>Abstract (Publicação Original)</h3>
            <p><strong>Background:</strong> Esophageal perforation is a time-critical emergency in which delayed diagnosis is associated with substantial morbidity and mortality. Fluoroscopic esophagography (FE) and computed tomography esophagram (CTE) are commonly used, but their optimal roles in the acute diagnostic pathway remain uncertain. We performed a systematic review and meta-analysis comparing the diagnostic performance of FE and CTE in adults with suspected esophageal perforation and clarifying their complementary utility.</p>
            <p><strong>Study Design:</strong> PubMed, Embase, and Cochrane Library were searched from inception to October 26, 2025, for observational studies evaluating both FE and CTE in adults with suspected esophageal perforation and providing data for 2 × 2 contingency tables. Protocol registered on OSF (DOI: <a href="https://doi.org/10.17605/OSF.IO/TYU9M" target="_blank" rel="noopener noreferrer">10.17605/OSF.IO/TYU9M</a>).</p>
            <p><strong>Results:</strong> Four retrospective studies including 439 patients met inclusion criteria; 69 patients (15.6%) had confirmed perforation. FE showed pooled sensitivity of 69.2% (95% CI, 48.9–84.0) and specificity of 98.4% (95% CI, 96.3–99.4). CTE showed higher sensitivity (81.8%; 95% CI, 38.5–97.0) and lower specificity (86.7%; 95% CI, 67.3–95.4). FE had significantly higher PPV (93.9% vs 38.5%, <em>P</em> &lt; .001), PLR (43.3 vs 6.2, <em>P</em> = .007), and AUC (0.978 vs 0.911, <em>P</em> = .013).</p>
            <h3>Síntese dos Resultados Diagnósticos</h3>
            <ul>
              <li><strong>População avaliada:</strong> 439 pacientes adultos em 4 estudos pareados (Terrazas 2020, Wei 2020, Awais 2019 e Wu 2013), sendo 69 casos (15,6%) confirmados.</li>
              <li><strong>Esofagografia por Tomografia (CTE):</strong> Sensibilidade bivariada de <strong>81,8%</strong>, especificidade de <strong>86,7%</strong>, VPN de <strong>95,3%</strong> e AUC de <strong>0,911</strong>.</li>
              <li><strong>Esofagografia Fluoroscópica (FE):</strong> Sensibilidade bivariada de <strong>69,2%</strong>, especificidade de <strong>98,4%</strong>, VPP de <strong>93,9%</strong>, PLR de <strong>43,3</strong> e AUC de <strong>0,978</strong>.</li>
            </ul>
            <h3>Estudos Primários Incluídos (PubMed & Crossref)</h3>
            <ul>
              <li><strong>Terrazas et al. (2020)</strong>, <em>Abdominal Radiology</em> · PMID: <a href="https://pubmed.ncbi.nlm.nih.gov/31435763/" target="_blank" rel="noopener noreferrer">31435763</a></li>
              <li><strong>Wei et al. (2020)</strong>, <em>AJR</em> · PMID: <a href="https://pubmed.ncbi.nlm.nih.gov/32515607/" target="_blank" rel="noopener noreferrer">32515607</a></li>
              <li><strong>Awais et al. (2019)</strong>, <em>Eur J Trauma Emerg Surg</em> · PMID: <a href="https://pubmed.ncbi.nlm.nih.gov/29484462/" target="_blank" rel="noopener noreferrer">29484462</a></li>
              <li><strong>Wu et al. (2013)</strong>, <em>AJR</em> · PMID: <a href="https://pubmed.ncbi.nlm.nih.gov/24147467/" target="_blank" rel="noopener noreferrer">24147467</a></li>
            </ul>
          `
        },
        "bastos-2026-active-smoking-sporadic-als": {
          categoria: "Resumo de Congresso (Pôster)",
          data: "Out 2026",
          tempoLeitura: "Pôster & Abstract",
          resumo: "Trabalho apresentado como primeira autora no XXXII Congresso Brasileiro de Neurologia (Rio de Janeiro) e publicado nos Arquivos de Neuro-Psiquiatria. Nesta revisão sistemática e meta-análise (12 estudos: 8 caso-controle e 4 de Randomização Mendeliana), não encontramos associação significativa entre tabagismo ativo e ELA esporádica na análise agrupada dos estudos caso-controle (OR 1,03; IC 95%: 0,78–1,37; P = 0,819).",
          palavrasChave: [
            "Esclerose Lateral Amiotrófica (ELA)",
            "Tabagismo Ativo",
            "Neurologia",
            "Revisão Sistemática & Meta-Análise",
            "XXXII CBN 2026",
            "DOI: 10.65034/anpabstract_cbn260252"
          ],
          conteudo: `
            <h3>Sobre a Apresentação</h3>
            <p>Apresentado como <strong>pôster</strong> no <strong>XXXII Congresso Brasileiro de Neurologia</strong> (outubro de 2026, Rio de Janeiro), com resumo publicado no suplemento oficial da revista <em>Arquivos de Neuro-Psiquiatria</em> (v. 84, p. S0252).</p>
            <h3>Síntese do Estudo</h3>
            <ul>
              <li><strong>Metodologia:</strong> Revisão sistemática e meta-análise segundo diretrizes Cochrane e PRISMA 2020 (protocolo PROSPERO #CRD42025603657), com buscas em Scopus, PubMed/MEDLINE, Web of Science e BVS. Foram incluídos <strong>12 estudos</strong> (8 caso-controle e 4 de Randomização Mendeliana).</li>
              <li><strong>Principais Resultados:</strong> A meta-análise de estudos caso-controle não demonstrou associação estatisticamente significativa (<strong>OR 1,03</strong>; IC 95%: 0,78 a 1,37; <em>P</em> = 0,819), mantendo estabilidade na análise <em>leave-one-out</em> e sem indícios de viés de publicação no teste de Egger (<em>P</em> = 0,391).</li>
              <li><strong>Conclusão:</strong> A evidência agrupada atual não sustenta de forma definitiva uma associação entre tabagismo ativo e ELA esporádica, reforçando a necessidade de coortes prospectivas bem controladas.</li>
            </ul>
            <h3>Verificação de Metadados</h3>
            <p>DOI verificado na base Crossref: <a href="https://doi.org/10.65034/anpabstract_cbn260252" target="_blank" rel="noopener noreferrer">10.65034/anpabstract_cbn260252</a> · Página oficial na <a href="https://www.arquivosdeneuropsiquiatria.org/article/the-potential-association-between-active-smoking-and-sporadic-als-a-systematic-review-and-meta-analysis/" target="_blank" rel="noopener noreferrer">Arquivos de Neuro-Psiquiatria</a>.</p>
          `
        }
      },
      ui: {
        seeDetails: "Ver detalhes",
        hideDetails: "Ocultar detalhes",
        readSynthesis: "Ler síntese & citação",
        citeBtn: "Citar",
        citeCopied: "Copiado!",
        printArticleBtn: "PDF / Imprimir",
        closeModalAria: "Fechar janela",
        abstractLabel: "Resumo",
        citationLabel: "Como citar este trabalho",
        openPdfBtn: "Abrir PDF Original",
        openJournalBtn: "Ver na Revista",
        openPubmedBtn: "Ver no PubMed",
        openDoiBtn: "DOI / Crossref",
        openBibtexBtn: "Arquivo BibTeX",
        footerNote: "Medicina & Pesquisa Clínica · UFSJ",
        backToTop: "Topo",
        printSheet: {
          docTitle: "Curriculo-Marina-Castello-Branco-Bastos-PT",
          headingSummary: "Resumo",
          headingEducation: "Formação & Afiliações",
          headingSkills: "Ferramentas, Métodos & Idiomas",
          headingAwards: "Prêmios & Reconhecimentos",
          headingTimeline: "Produção Científica, Extensão, Ensino & Liderança",
          generatedNote: "Currículo gerado a partir de marinabastosmed.com.br · Lattes atualizado em"
        }
      }
    },

    en: {
      htmlLang: "en",
      meta: {
        title: "Marina Castello Branco Bastos | Medicine & Clinical Research",
        description: "Academic portfolio, CV, and scientific production of Marina Castello Branco Bastos — 4th-year Medical Student (UFSJ), clinical research, biostatistics, and Evidence-Based Medicine."
      },
      nav: {
        role: "Medicine & Research",
        overview: "Overview",
        cv: "CV / Timeline",
        links: "Links",
        langAria: "Switch language between Portuguese and English"
      },
      hero: {
        kicker: "UFSJ · São João del-Rei & Belo Horizonte, Brazil",
        positioning: "4th-Year Medical Student (8th Semester) at UFSJ • Clinical Research, Biostatistics & Evidence-Based Medicine",
        bio: "Combining evidence synthesis (systematic reviews, meta-analyses, and ecological studies) with community-based health initiatives in Brazil's Unified Health System (SUS), focused on Clinical Neurology, Psychiatry, and Geriatrics.",
        interests: [
          "Clinical Neurology",
          "Psychiatry",
          "Geriatrics",
          "Meta-Analyses",
          "Epidemiology"
        ],
        btnPrint: "Download / Print CV",
        btnContact: "Contact",
        quickLinks: {
          lattes: "Lattes CV",
          orcid: "ORCID",
          linkedin: "LinkedIn",
          links: "Links"
        }
      },
      bento: {
        divulgacao: {
          kicker: "Science Communication",
          title: "@marinabastosmed",
          description: "Authorial science communication initiative on Evidence-Based Medicine, biostatistics, and critical appraisal of clinical papers for medical students, residents, and researchers.",
          channels: ["Instagram", "TikTok", "YouTube"],
          ctaMediaKit: "Open Media Kit",
          ctaInstagram: "View profile"
        },
        pesquisa: {
          kicker: "Research & Publications",
          title: "Selected highlights",
          viewAll: "View full research history",
          items: [
            {
              articleId: "oliveira-2026-ct-fluoroscopy-esophageal-perforation",
              tag: "ORIGINAL ARTICLE · JUL 2026",
              role: "Co-author",
              title: "CT for Detection, Fluoroscopy for Confirmation: A Meta-Analysis of Imaging in Suspected Esophageal Perforation",
              venue: "The American Surgeon™ (SAGE Journals) · PMID 42528088",
              impact: "Bivariate diagnostic meta-analysis (439 patients) establishing the complementary roles of initial CTE screening and selective confirmatory fluoroscopic esophagography.",
              actionLabel: "Read summary & PDF"
            },
            {
              articleId: "bastos-2026-active-smoking-sporadic-als",
              tag: "FIRST AUTHOR · OCT 2026",
              role: "First Author",
              title: "The potential association between active smoking and sporadic ALS: a Systematic Review and Meta-Analysis",
              venue: "XXXII Brazilian Congress of Neurology · Arquivos de Neuro-Psiquiatria",
              impact: "Systematic review and meta-analysis of 12 studies (case-control and Mendelian Randomization) presented as a poster in Rio de Janeiro.",
              actionLabel: "Read summary & citation"
            },
            {
              articleId: null,
              timelineFilter: "research",
              tag: "CONGRESSES · 2025",
              role: "Co-author · 3 studies",
              title: "Epidemiological & Ecological Studies in Brazilian Public Health (SUS)",
              venue: "Time-series analyses (2013–2023) · National Congress Presentations",
              impact: "Seasonality of venous thromboembolism mortality in Brazil and regional epidemiological trends in acquired syphilis.",
              actionLabel: "View in CV"
            }
          ]
        },
        extensaoEnsino: {
          kicker: "Leadership, Outreach & Teaching",
          title: "Core impact pillars",
          viewAll: "View full timeline",
          pillars: [
            {
              period: "APR 2025 – PRESENT",
              title: "QualiRenal · Nephrology Outreach (UFSJ)",
              summary: "Scholarship recipient coordinating a 12-student team delivering weekly interventions for CKD patients. University outreach award for the QualiRenal project at UFSJ."
            },
            {
              period: "2026 · INNOVATION",
              title: "Acolhe App · Emotional Health in Medical School",
              summary: "Co-creator and first author of the Acolhe mobile app dedicated to medical students' emotional well-being (Technical Production & Innovation in Lattes)."
            },
            {
              period: "2024",
              title: "Happy Heart Project · Pediatric Cardiology (UFSJ)",
              summary: "Founder and coordinator of a community outreach initiative on pediatric cardiovascular health and support for families of children with congenital heart disease."
            },
            {
              period: "2023 – 2024 · LAW 6,102/2024",
              title: "Strengthening Prenatal Care in Primary Health Care",
              summary: "Unified prenatal scheduling center built under PROEX/UFSJ outreach and enacted into permanent public policy via Municipal Law No. 6,102/2024."
            },
            {
              period: "2023 – 2026",
              title: "Teaching, Academic Leagues & Congresses",
              summary: "Teaching assistant in IT & Research Methodology and paid TA in Anatomy & Physiology II (UFSJ); UFSJ representative at SAMMG, General Secretary of LACOR, and organizing committees including ABN Southeast Summit."
            }
          ]
        },
        parcerias: {
          kicker: "Roles & Partnerships",
          title: "Medical education & research training",
          items: [
            {
              org: "Meta-Analysis Academy",
              period: "JUL 2025 – PRESENT",
              role: "Local Representative and Influencer",
              description: "Representing Meta-Analysis Academy locally to promote hands-on training in systematic reviews and meta-analyses among medical students, alongside social media content on Evidence-Based Medicine and research methods.",
              badge: "Research & EBM",
              ctaLabel: "Join waitlist",
              urlKey: "metaAnalysisAcademy"
            },
            {
              org: "MedCof Group",
              period: "OCT 2025 – PRESENT",
              role: "Ambassador",
              description: "Serving as campus ambassador among medical students, recording studio videos, and creating educational content focused on clinical reasoning and medical residency preparation.",
              badge: "Coupon: MARINABASTOS",
              ctaLabel: "Explore MedCof",
              urlKey: "medcof"
            }
          ]
        },
        compacto: {
          kicker: "Profile Snapshot",
          education: {
            label: "Education & Memberships",
            lines: [
              "MD Candidate · UFSJ (2023–2028 · 4th Year)",
              "Student Member · ABN & SBN (2026–Present)",
              "High School in Brazil & Portugal · Exchange in Australia"
            ]
          },
          awards: {
            label: "Awards & Recognition",
            items: [
              "University outreach award — QualiRenal project (UFSJ)",
              "Municipal Law No. 6,102/2024 — SUS Prenatal Policy",
              "First Author — XXXII Brazilian Congress of Neurology (2026)",
              "Technical Innovation — Acolhe Emotional Health App (2026)"
            ]
          },
          tools: {
            label: "Tools & Methods",
            chips: [
              "R (Meta-Analysis)",
              "Biostatistics",
              "PRISMA & Cochrane",
              "Rayyan",
              "Time-Series / SUS",
              "RoB 2 & QUADAS-2"
            ]
          },
          languages: {
            label: "Languages",
            items: [
              { name: "Portuguese", level: "Native" },
              { name: "English", level: "Fluent" },
              { name: "Spanish", level: "Intermediate" },
              { name: "German", level: "Basic" }
            ]
          }
        }
      },
      curriculo: {
        kicker: "Curated Track Record",
        title: "Curriculum Vitae & Timeline",
        subtitle: "Key milestones in reverse chronological order (ongoing roles first), consolidated from Lattes CV and LinkedIn.",
        btnPrint: "Download / Print CV",
        countSingular: "milestone shown",
        countPlural: "milestones shown",
        groupCurrent: "Ongoing",
        groupCompleted: "Completed milestones",
        filters: [
          { key: "all", label: "All" },
          { key: "research", label: "Research" },
          { key: "extension", label: "Outreach & Leadership" },
          { key: "teaching", label: "Teaching" },
          { key: "awards", label: "Awards & Congresses" }
        ],
        categoryLabels: {
          research: "Research",
          extension: "Outreach & Leadership",
          teaching: "Teaching",
          awards: "Awards & Congresses"
        },
        items: [
          // --- ONGOING (MOST RECENT START FIRST) ---
          {
            id: "abn-sbn-2026",
            current: true,
            period: "MAR 2026 – PRESENT",
            title: "Student Member — Neurology & Nephrology",
            institution: "Brazilian Academy of Neurology (ABN) & Brazilian Society of Nephrology (SBN)",
            categories: ["extension"],
            impact: "Institutional membership in Brazil's national neurology and nephrology societies, aligned with clinical research and chronic kidney disease outreach."
          },
          {
            id: "medcof-2025",
            current: true,
            period: "OCT 2025 – PRESENT",
            title: "Ambassador",
            institution: "MedCof Group",
            categories: ["extension"],
            impact: "Campus ambassador among medical students, recording studio videos and creating educational content for social media.",
            details: [
              "Focused on active learning strategies, clinical reasoning, and medical residency exam preparation.",
              "Official ambassador discount code: MARINABASTOS."
            ],
            externalUrlKey: "medcof",
            externalUrlLabel: "Visit ambassador page"
          },
          {
            id: "meta-analysis-academy-2025",
            current: true,
            period: "JUL 2025 – PRESENT",
            title: "Local Representative and Influencer",
            institution: "Meta-Analysis Academy",
            categories: ["research"],
            impact: "Representing Meta-Analysis Academy locally to promote systematic review and meta-analysis training among medical students while creating Evidence-Based Medicine content.",
            details: [
              "Shares practical workflows for evidence synthesis, critical appraisal, PRISMA/Cochrane guidelines, Rayyan, and meta-analysis in R.",
              "Connects students seeking collaborative clinical research groups."
            ],
            externalUrlKey: "metaAnalysisAcademy",
            externalUrlLabel: "Visit Meta-Analysis Academy"
          },
          {
            id: "qualirenal-2025",
            current: true,
            period: "APR 2025 – PRESENT",
            title: "Extension Scholarship & Team Lead — QualiRenal Project",
            institution: "Federal University of São João del-Rei (UFSJ) · Nephrology Outreach",
            categories: ["extension", "awards"],
            impact: "Coordinates a 12-student team running weekly interventions for chronic kidney disease patients; recipient of the University outreach award for the QualiRenal project at UFSJ.",
            details: [
              "Faculty advisor: Prof. Jacqueline Tibúrcio (UFSJ).",
              "Manages project logistics, weekly clinic schedules, and faculty reporting.",
              "Recognition: University outreach award for the QualiRenal project at UFSJ."
            ]
          },
          {
            id: "medicina-ufsj-2023",
            current: true,
            period: "MAR 2023 – PRESENT",
            title: "MD Program (4th Year / 8th Semester · expected Dec 2028)",
            institution: "Federal University of São João del-Rei (UFSJ) · Dom Bosco Campus",
            categories: ["teaching"],
            impact: "Full-time medical degree focused on Clinical Neurology, Psychiatry, Geriatrics, Biostatistics, and Evidence-Based Medicine.",
            details: [
              "Also served as class representative during medical school.",
              "Prior education: Colégio Santo Antônio (Brazil), two years of high school in Portugal (Quinta das Palmeiras & Gafanha da Nazaré), and English exchange at Gold Coast Learning Centre (Australia)."
            ]
          },

          // --- COMPLETED MILESTONES (REVERSE CHRONOLOGICAL) ---
          {
            id: "cbn-als-2026",
            current: false,
            period: "OCT 2026",
            title: "First Author (Poster & Abstract) — Active Smoking and Sporadic ALS",
            institution: "XXXII Brazilian Congress of Neurology · Arquivos de Neuro-Psiquiatria",
            categories: ["research", "awards"],
            impact: "Systematic review and meta-analysis (12 studies; OR 1.03; 95% CI: 0.78–1.37) presented in Rio de Janeiro and published in the official ABN supplement (v. 84, p. S0252).",
            details: [
              "PROSPERO protocol #CRD42025603657 following PRISMA 2020 and Cochrane guidelines (8 case-control + 4 Mendelian Randomization studies).",
              "Crossref DOI: 10.65034/anpabstract_cbn260252."
            ],
            articleId: "bastos-2026-active-smoking-sporadic-als"
          },
          {
            id: "american-surgeon-2026",
            current: false,
            period: "JUL 2026",
            title: "Co-author, Original Article — Esophageal Perforation Imaging Meta-Analysis",
            institution: "The American Surgeon™ (SAGE Journals)",
            categories: ["research"],
            impact: "Diagnostic accuracy meta-analysis (439 patients; 4 paired studies) comparing CTE for initial screening and fluoroscopic esophagography for confirmation.",
            details: [
              "Key findings: CTE bivariate sensitivity 81.8%; FE specificity 98.4%, PPV 93.9%, and AUC 0.978 vs. 0.911 (P = 0.013).",
              "Indexed in PubMed (PMID: 42528088) and Crossref (DOI: 10.1177/00031348261472868)."
            ],
            articleId: "oliveira-2026-ct-fluoroscopy-esophageal-perforation"
          },
          {
            id: "abn-summit-2026",
            current: false,
            period: "MAY 2026",
            title: "Organizing Committee Monitor — ABN Southeast Summit 2026",
            institution: "Brazilian Academy of Neurology (AMMG · Belo Horizonte, Brazil)",
            categories: ["awards", "extension"],
            impact: "Served on the organizing committee of the ABN Southeast Regional Summit (May 15–16, 2026; 17 h)."
          },
          {
            id: "app-acolhe-2026",
            current: false,
            period: "2026",
            title: "Co-creator & First Author — Acolhe Mobile App",
            institution: "Technical Production & Innovation · UFSJ",
            categories: ["extension"],
            impact: "Developed the Acolhe emotional-health app for medical students, recorded in the Lattes CV under Technical Production and Innovation.",
            details: [
              "Authors (Lattes): BASTOS, M. C. B.; SILVA, T. L.; LIMA, G. M. L.; REIS, A. V.; SILVA, H. A."
            ]
          },
          {
            id: "transformando-historias-2026",
            current: false,
            period: "APR 2024 – MAR 2026",
            title: "Mental Health Outreach — Transforming Stories Program",
            institution: "Tejuco Primary Care Unit · Department of Medicine (DEMED/UFSJ)",
            categories: ["extension"],
            impact: "Co-facilitated weekly group therapy sessions for patients experiencing psychosis and psychological distress, integrating Jungian theory, art therapy, and Psychiatric Reform principles.",
            details: [
              "Official Lattes period: April 1, 2024 to March 31, 2026 (volunteer).",
              "Advisor: Prof. Dr. Paulo Maurício de Oliveira Vieira (DEMED/UFSJ).",
              "Inspired by Nise da Silveira's Psychiatric Reform, combining art therapy, fairy-tale narrative reframing, and therapeutic psychopharmacology."
            ]
          },
          {
            id: "monitoria-ti-metodologia-2026",
            current: false,
            period: "AUG 2025 – JAN 2026",
            title: "Teaching Assistant — IT & Research Methodology",
            institution: "Medicine Program · UFSJ",
            categories: ["teaching"],
            impact: "Developed instructional materials for 2nd-year medical students and mentored undergraduates in drafting clinical research protocols."
          },
          {
            id: "sammg-congressos-2025",
            current: false,
            period: "2024 – 2025",
            title: "UFSJ Representative & Medical Congress Organizing Committees",
            institution: "Medical Student Society of Minas Gerais (SAMMG / AMMG)",
            categories: ["extension", "awards"],
            impact: "Institutional representative on the Interior Affairs Committee and organizing committee member across 5 major state and national medical congresses.",
            details: [
              "XIV SAMMG Congress — Medical Revolution, Technology and the Future of Medicine (Nov 2025, AMMG, 30 h).",
              "III Minas Gerais Congress on Multiple Sclerosis and NMOSD (2025).",
              "13th SAMMG Congress — largest medical student congress in Minas Gerais (2024).",
              "5th SAMMG Urgency and Emergency Conference (Aug–Sep 2024).",
              "5th Interdisciplinary Medical Congress — 5th CIAM (Mar–Nov 2024)."
            ]
          },
          {
            id: "epidemiologia-congressos-2025",
            current: false,
            period: "2025",
            title: "Co-author of 3 Epidemiological & Ecological Congress Presentations",
            institution: "National Medical Congresses (Brazil)",
            categories: ["research", "awards"],
            impact: "Time-series and regional epidemiological studies in Brazil covering venous thromboembolism mortality and acquired syphilis.",
            details: [
              "ROSÁRIO, N. M. L.; BASTOS, M. C. B.; SAD, D. M. P. S. — Seasonality of venous thromboembolism deaths in Brazil: ecological time-series study (2013–2023).",
              "BRAGA, L. A.; MENDES, J. C.; LIMA, G. M. L.; BASTOS, M. C. B.; GONÇALO, V. A.; BASTOS, F. M. — Epidemiological profile of acquired syphilis in older adults in Brazil (2019–2023).",
              "MENDES, J. C.; BRAGA, L. A.; LIMA, G. M. L.; BASTOS, M. C. B.; GONÇALO, V. A.; LINDOSO, A. G. A. — Rising mortality from acquired syphilis in Brazil (2018–2023): a regional analysis."
            ]
          },
          {
            id: "ic-dm1-2025",
            current: false,
            period: "SEP 2024 – AUG 2025",
            title: "Undergraduate Research — Breastfeeding & Type 1 Diabetes in SUS",
            institution: "Federal University of São João del-Rei (UFSJ)",
            categories: ["research"],
            impact: "Field data collection and descriptive statistical analysis of dietary profiles among children and adolescents with and without Type 1 diabetes in São João del-Rei's public health system.",
            details: [
              "Advisor: Prof. Luciane Teixeira Passos Giarola (volunteer research student).",
              "Submitted to the XXXII Undergraduate Research Seminar at the XXIII UFSJ Academic & Scientific Production Congress (2026)."
            ]
          },
          {
            id: "monitoria-anatomofisio-2025",
            current: false,
            period: "NOV 2024 – FEB 2025",
            title: "Paid Teaching Assistant (20 h/week) — Human Anatomy & Physiology II",
            institution: "Physical Education Program · UFSJ",
            categories: ["teaching"],
            impact: "Paid scholarship TA supporting students across cardiovascular, respiratory, renal/genitourinary, and digestive systems under Prof. Erika Alvarenga.",
            details: [
              "Official Lattes scholarship term: November 7, 2024 to February 26, 2025 (20 h/week)."
            ]
          },
          {
            id: "coracao-feliz-2024",
            current: false,
            period: "2024",
            title: "Founder & Coordinator — Happy Heart Outreach Program",
            institution: "Federal University of São João del-Rei (UFSJ)",
            categories: ["extension"],
            impact: "Founded and coordinated a community outreach program dedicated to pediatric cardiovascular health and support for families of children with congenital heart disease.",
            details: [
              "Team (Lattes): Marina Castello Branco Bastos (Coordinator), Arthur Morato Moreira Fonseca, and Mylvia David Chiaradia de Resende."
            ]
          },
          {
            id: "lan-2024",
            current: false,
            period: "SEP 2023 – SEP 2024",
            title: "Member — Neurology Academic League (LAN)",
            institution: "Federal University of São João del-Rei (UFSJ)",
            categories: ["extension"],
            impact: "Active member in clinical case discussions, seminars, and neurology outreach initiatives."
          },
          {
            id: "neurociencia-exp-2024",
            current: false,
            period: "AUG 2023 – JUL 2024",
            title: "Undergraduate Researcher — Experimental Neuroscience (2 projects)",
            institution: "Rehabilitation Laboratory · DEMED / CDB-UFSJ",
            categories: ["research"],
            impact: "Contributed to two murine experimental projects (vitamin B12 + resistance exercise in Alzheimer's disease and auditory awareness), supervised by Prof. Dr. Liliam Midori Ide.",
            details: [
              "Project 1 (Feb–Jul 2024 · 86 h): Effect of vitamin B12 on memory in rats with Alzheimer's disease combined with progressive resistance exercise — animal care, behavioral testing, stereotaxic neurosurgery, and biological sample collection.",
              "Project 2 (Aug 2023–Feb 2024 · 40 h): Experimental model of non-verbal report of auditory awareness in Rattus norvegicus."
            ]
          },
          {
            id: "prenatal-lei-2024",
            current: false,
            period: "AUG 2023 – MAR 2024",
            title: "Outreach & Public Policy — Strengthening Prenatal Care in Primary Health Care",
            institution: "PROEX/UFSJ · Municipal Health Secretariat of São João del-Rei",
            categories: ["extension", "awards"],
            impact: "Led prenatal education groups and helped operate the unified prenatal scheduling center, enacted into permanent policy by Municipal Law No. 6,102/2024.",
            details: [
              "Advisor: Prof. Esther Daibert Angelo Manfrini (PROEX Call 007/2022).",
              "Municipal Law No. 6,102/2024 mandated ongoing centralized prenatal scheduling by the municipal health system (highlighted in Lattes under Outreach and Innovation)."
            ]
          },
          {
            id: "lacor-2023",
            current: false,
            period: "AUG 2023 – DEC 2023",
            title: "General Secretary — Cardiology Academic League (LACOR)",
            institution: "Federal University of São João del-Rei (UFSJ)",
            categories: ["extension"],
            impact: "Board director overseeing administrative governance, treasury, financial auditing, and educational event planning (league member since Apr 2023)."
          }
        ]
      },
      artigos: {
        "oliveira-2026-ct-fluoroscopy-esophageal-perforation": {
          categoria: "Meta-Analysis & Systematic Review",
          data: "Jul 2026",
          tempoLeitura: "Original Article (10 pp.)",
          resumo: "In this systematic review and meta-analysis of 439 patients across 4 retrospective studies, we evaluated and compared the diagnostic accuracy of fluoroscopic esophagography (FE) and CT esophagram (CTE) in adults with suspected esophageal perforation. CTE showed higher bivariate sensitivity (81.8%) for initial screening, whereas FE demonstrated superior confirmatory accuracy (98.4% specificity, 93.9% PPV, PLR 43.3, and AUC 0.978 vs. 0.911; P = 0.013).",
          palavrasChave: [
            "Esophageal Perforation",
            "Computed Tomography (CTE)",
            "Fluoroscopic Esophagography (FE)",
            "Diagnostic Accuracy",
            "Meta-Analysis",
            "PMID: 42528088"
          ],
          conteudo: `
            <h3>Abstract (Original Publication)</h3>
            <p><strong>Background:</strong> Esophageal perforation is a time-critical emergency in which delayed diagnosis is associated with substantial morbidity and mortality. Fluoroscopic esophagography (FE) and computed tomography esophagram (CTE) are commonly used, but their optimal roles in the acute diagnostic pathway remain uncertain. We performed a systematic review and meta-analysis comparing the diagnostic performance of FE and CTE in adults with suspected esophageal perforation and clarifying their complementary utility.</p>
            <p><strong>Study Design:</strong> PubMed, Embase, and Cochrane Library were searched from inception to October 26, 2025, for observational studies evaluating both FE and CTE in adults with suspected esophageal perforation and providing data for 2 × 2 contingency tables. Protocol registered on OSF (DOI: <a href="https://doi.org/10.17605/OSF.IO/TYU9M" target="_blank" rel="noopener noreferrer">10.17605/OSF.IO/TYU9M</a>).</p>
            <p><strong>Results:</strong> Four retrospective studies including 439 patients met inclusion criteria; 69 patients (15.6%) had confirmed perforation. FE showed pooled sensitivity of 69.2% (95% CI, 48.9–84.0) and specificity of 98.4% (95% CI, 96.3–99.4). CTE showed higher sensitivity (81.8%; 95% CI, 38.5–97.0) and lower specificity (86.7%; 95% CI, 67.3–95.4). FE had significantly higher PPV (93.9% vs 38.5%, <em>P</em> &lt; .001), PLR (43.3 vs 6.2, <em>P</em> = .007), and AUC (0.978 vs 0.911, <em>P</em> = .013).</p>
            <h3>Key Diagnostic Estimates</h3>
            <ul>
              <li><strong>Study cohort:</strong> 439 adult patients across 4 paired comparative studies (Terrazas 2020, Wei 2020, Awais 2019, and Wu 2013), with 69 confirmed perforations (15.6%).</li>
              <li><strong>CT Esophagram (CTE):</strong> Bivariate sensitivity <strong>81.8%</strong>, specificity <strong>86.7%</strong>, NPV <strong>95.3%</strong>, and AUC <strong>0.911</strong>.</li>
              <li><strong>Fluoroscopic Esophagography (FE):</strong> Bivariate sensitivity <strong>69.2%</strong>, specificity <strong>98.4%</strong>, PPV <strong>93.9%</strong>, PLR <strong>43.3</strong>, and AUC <strong>0.978</strong>.</li>
            </ul>
            <h3>Included Primary Studies (PubMed & Crossref)</h3>
            <ul>
              <li><strong>Terrazas et al. (2020)</strong>, <em>Abdominal Radiology</em> · PMID: <a href="https://pubmed.ncbi.nlm.nih.gov/31435763/" target="_blank" rel="noopener noreferrer">31435763</a></li>
              <li><strong>Wei et al. (2020)</strong>, <em>AJR</em> · PMID: <a href="https://pubmed.ncbi.nlm.nih.gov/32515607/" target="_blank" rel="noopener noreferrer">32515607</a></li>
              <li><strong>Awais et al. (2019)</strong>, <em>Eur J Trauma Emerg Surg</em> · PMID: <a href="https://pubmed.ncbi.nlm.nih.gov/29484462/" target="_blank" rel="noopener noreferrer">29484462</a></li>
              <li><strong>Wu et al. (2013)</strong>, <em>AJR</em> · PMID: <a href="https://pubmed.ncbi.nlm.nih.gov/24147467/" target="_blank" rel="noopener noreferrer">24147467</a></li>
            </ul>
          `
        },
        "bastos-2026-active-smoking-sporadic-als": {
          categoria: "Congress Abstract (Poster)",
          data: "Oct 2026",
          tempoLeitura: "Poster & Abstract",
          resumo: "Presented as first author at the XXXII Brazilian Congress of Neurology (Rio de Janeiro) and published in Arquivos de Neuro-Psiquiatria. Across 12 included studies (8 case-control and 4 Mendelian Randomization), pooled case-control estimates showed no statistically significant association between active smoking and sporadic ALS (OR 1.03; 95% CI: 0.78–1.37; P = 0.819).",
          palavrasChave: [
            "Amyotrophic Lateral Sclerosis (ALS)",
            "Active Smoking",
            "Neurology",
            "Systematic Review & Meta-Analysis",
            "XXXII CBN 2026",
            "DOI: 10.65034/anpabstract_cbn260252"
          ],
          conteudo: `
            <h3>Presentation Overview</h3>
            <p>Presented as a <strong>poster</strong> at the <strong>XXXII Brazilian Congress of Neurology</strong> (October 2026, Rio de Janeiro), with the abstract published in the official supplement of <em>Arquivos de Neuro-Psiquiatria</em> (v. 84, p. S0252).</p>
            <h3>Study Summary</h3>
            <ul>
              <li><strong>Methodology:</strong> Systematic review and meta-analysis conducted per Cochrane and PRISMA 2020 guidelines (PROSPERO #CRD42025603657), searching Scopus, PubMed/MEDLINE, Web of Science, and BVS. Included <strong>12 studies</strong> (8 case-control and 4 Mendelian Randomization).</li>
              <li><strong>Main Findings:</strong> Pooled case-control analysis demonstrated no clear association between active smoking and sporadic ALS (<strong>OR 1.03</strong>; 95% CI: 0.78–1.37; <em>P</em> = 0.819), with stability on <em>leave-one-out</em> sensitivity testing and no evidence of publication bias on Egger's test (<em>P</em> = 0.391).</li>
              <li><strong>Conclusion:</strong> Current pooled epidemiological evidence does not conclusively establish active smoking as an independent risk factor for sporadic ALS, underscoring the need for well-controlled prospective cohorts.</li>
            </ul>
            <h3>Verified Metadata</h3>
            <p>Crossref DOI: <a href="https://doi.org/10.65034/anpabstract_cbn260252" target="_blank" rel="noopener noreferrer">10.65034/anpabstract_cbn260252</a> · Official abstract at <a href="https://www.arquivosdeneuropsiquiatria.org/article/the-potential-association-between-active-smoking-and-sporadic-als-a-systematic-review-and-meta-analysis/" target="_blank" rel="noopener noreferrer">Arquivos de Neuro-Psiquiatria</a>.</p>
          `
        }
      },
      ui: {
        seeDetails: "View details",
        hideDetails: "Hide details",
        readSynthesis: "Read summary & citation",
        citeBtn: "Cite",
        citeCopied: "Copied!",
        printArticleBtn: "PDF / Print",
        closeModalAria: "Close modal",
        abstractLabel: "Abstract",
        citationLabel: "How to cite this work",
        openPdfBtn: "Open Original PDF",
        openJournalBtn: "View in Journal",
        openPubmedBtn: "View on PubMed",
        openDoiBtn: "DOI / Crossref",
        openBibtexBtn: "BibTeX File",
        footerNote: "Medicine & Clinical Research · UFSJ",
        backToTop: "Top",
        printSheet: {
          docTitle: "CV-Marina-Castello-Branco-Bastos-EN",
          headingSummary: "Summary",
          headingEducation: "Education & Memberships",
          headingSkills: "Tools, Methods & Languages",
          headingAwards: "Awards & Recognition",
          headingTimeline: "Research, Outreach, Teaching & Leadership",
          generatedNote: "Curriculum vitae generated from marinabastosmed.com.br · Lattes updated"
        }
      }
    }
  },

  // --------------------------------------------------------------------------
  // 3. COMPATIBILIDADE PRESERVADA PARA indicacoes.html
  // --------------------------------------------------------------------------
  indicacoes: [
    {
      id: "medcof",
      selo: "Minha Indicação · Cupom: MARINABASTOS",
      titulo: "Grupo MedCof",
      subtitulo: "Preparação para provas de Residência Médica e raciocínio clínico",
      link: "https://embaixadores.medcof.com.br?embaixador=mnt",
      textoBotao: "Quero entrar no MedCof (Cupom: MARINABASTOS)",
      depoimentoDestaque: "Uso e indico o MedCof pela profundidade das aulas e pela forma prática como o curso trabalha o raciocínio clínico para as provas de Residência Médica.",
      descricao: [
        "Escolhi ser embaixadora do MedCof porque me identifico muito com a didática dos professores e com a organização do estudo. As aulas vão além da memorização e me ajudam a construir raciocínio clínico tanto para as provas de Residência quanto para a prática médica.",
        "O banco de questões comentadas (QBank) e o sistema de revisão espaçada facilitam bastante a minha rotina na faculdade. Se você quiser entrar no MedCof, usando o meu link de embaixadora e o cupom MARINABASTOS você garante condições especiais na matrícula."
      ],
      pilares: [
        "Meu cupom de Embaixadora: MARINABASTOS",
        "Aulas direcionadas e aprofundadas com professores especialistas",
        "QBank completo com questões comentadas alternativa por alternativa e filtros personalizados",
        "Metodologia de estudo ativo, flashcards e revisão espaçada para fixação do conteúdo"
      ]
    },
    {
      id: "meta-analysis-academy",
      selo: "Minha Indicação · Pesquisa & Metodologia",
      titulo: "Meta Analysis Academy",
      subtitulo: "Formação prática em Revisão Sistemática, Meta-Análise e Medicina Baseada em Evidências",
      link: "https://m.metaanalysisacademy.com/marina3",
      textoBotao: "Quero entrar no Meta Analysis Academy (Lista de Espera)",
      depoimentoDestaque: "Foi por meio do Meta Analysis Academy que aprendi a interpretar criticamente artigos com escalas de análise de viés validadas e a trabalhar em revisões sistemáticas.",
      descricao: [
        "O Meta Analysis Academy me trouxe ensinamentos essenciais em metodologia científica e meta-análise, mostrando na prática cada etapa de um estudo, desde a formulação da pergunta clínica e busca nas bases de dados até a extração padronizada e análise estatística.",
        "Além da parte metodológica, o curso oferece um excelente networking por meio de grupos de pesquisa colaborativos, onde pude me conectar com estudantes e médicos de diferentes instituições. Recomendo fortemente! Você pode entrar na lista de espera pelo botão abaixo."
      ],
      pilares: [
        "Networking por meio de grupos de pesquisa colaborativos",
        "Ensinamentos práticos em metodologia científica e meta-análise",
        "Interpretação crítica de artigos com escalas de análise de viés validadas (como QUADAS-2, RoB 2 e ROBINS-I)",
        "Acompanhamento do desenho do estudo até a submissão"
      ]
    }
  ]
};
