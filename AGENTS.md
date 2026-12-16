# Protocolo de Desenvolvimento do Portal (PDP)

Versão 1.1 · 16 de dezembro de 2026 · Ricardo Aldana

Este protocolo orienta o planejamento, a redação, o design, a implementação e a manutenção do portal. Consultar a versão vigente antes de propor ou executar mudanças. Preservar as decisões aprovadas, apontar incompatibilidades e alterar premissas somente por determinação explícita de Ricardo Aldana.

## Comandos

- **Aplicar PDP** — usar as premissas vigentes na tarefa.
- **Revisar PDP** — apresentar as premissas para discussão.
- **Validar PDP** — verificar a conformidade de uma proposta ou entrega e indicar os ajustes necessários.
- **Atualizar PDP** — registrar as mudanças autorizadas, a versão e a data.
- **Auditar PDP** — examinar o portal, documentar desvios com evidências e recomendar correções.

## Finalidades

O portal reúne trajetória profissional, pesquisa e produção autoral. Seu eixo é a relação entre aprendizagem, estratégia e resultados. Deve apoiar a comunicação com a comunidade acadêmica, apresentar competências e resultados profissionais e explicar possibilidades de parceria a seus destinatários.

## Intencionalidade editorial

Antes de produzir ou revisar uma página, artigo, apresentação, PDF ou chamada, responder às sete perguntas no planejamento editorial. Aproveitar as respostas já disponíveis no contexto.

1. **Interlocutor** — Para quem escrevemos prioritariamente?
2. **Contexto** — Por que a pessoa chegou aqui? Recebeu um link direto ou veio pela navegação do portal?
3. **Necessidade** — Que problema, dúvida ou decisão a trouxe até o conteúdo?
4. **Percepção** — Como queremos que o leitor reconheça o autor e sua contribuição?
5. **Evidência** — Que resultados, casos, métodos ou referências sustentam essa percepção?
6. **Ação** — O que o leitor deve poder fazer depois da leitura?
7. **Interferência** — Que interpretação indesejada outro público poderia fazer? Como ajustar a linguagem, os exemplos, o convite ou a distribuição para reduzir esse risco?

Usar as respostas para definir o título, o protagonista da narrativa, o vocabulário, as evidências, a hierarquia visual e o convite final. Fazer a mesma avaliação em materiais que circulam fora do portal. O leitor que recebe um PDF ou link direto deve compreender a finalidade da peça sem depender da página inicial.

### Aplicação por público

| Conteúdo | Interlocutor e decisão | Orientação editorial |
| --- | --- | --- |
| Perfil e apresentação profissional | Recrutadores, CHRO e lideranças de DHO avaliam uma possível contratação. | Evidenciar a contribuição pessoal do especialista, sua capacidade de execução, influência transversal e resultados dentro da organização. Facilitar a consulta ao currículo e o contato profissional. |
| Parcerias | Consultores independentes, sócios e responsáveis por consultorias avaliam uma entrega conjunta. | Explicar em linguagem direta como o parceiro pode oferecer soluções sob sua própria marca (white label). Delimitar papéis, entregáveis, relacionamento com o cliente e condições de visibilidade conforme o acordo. |
| Produção acadêmica | Pesquisadores, docentes e estudantes avaliam contribuições científicas. | Apresentar perguntas de pesquisa, métodos, resultados, autoria e referências. Facilitar a consulta, a citação e a colaboração. |
| Produção autoral transversal | Leitores de diferentes áreas buscam compreender um tema. | Organizar o texto em torno da questão investigada. Distinguir experiência, hipótese e evidência. Preservar a finalidade informativa sem inserir ofertas comerciais por padrão. |

### Critério de revisão

Ler a peça do ponto de vista do destinatário principal e de um segundo público plausível. Verificar o que cada um entenderia sobre a contribuição oferecida e a ação esperada. Se as decisões forem diferentes, avaliar versões próprias.

Por exemplo, uma apresentação profissional de uma página pode demonstrar como o especialista implantou uma certificação e acompanhou o desempenho em operação. Uma apresentação de parcerias pode explicar como uma consultoria incorpora a certificação ao seu portfólio, quais etapas o parceiro técnico executa e quem responde perante o cliente.

Definir a abordagem editorial antes de decidir a navegação ou a separação em portais. A escolha entre portal único e portais independentes permanece aberta.

## Filosofia e arquitetura tecnológica

- Aplicar a Tecnessência e a inovação frugal. Explorar os recursos disponíveis e priorizar soluções gratuitas, de baixo custo e abertas, com autonomia e facilidade de manutenção.
- Usar IA para ampliar a produtividade, preservando a decisão estratégica e a curadoria humana.
- Usar Quarto para produção, GitHub para versionamento, GitHub Actions para automação e GitHub Pages para publicação.
- Evoluir de forma modular e incremental. Separar conteúdo, apresentação e gestão. Desenvolver recursos de CMS para cadastrar, editar, classificar, relacionar, pesquisar e publicar conteúdos.
- Tratar a publicação estática como característica da infraestrutura atual, sem estabelecer preferência por páginas estáticas ou limitar a evolução funcional.

## Design e arquitetura da informação

- Manter a identidade em azul-escuro dessaturado, a navegação lateral esquerda e a consistência entre páginas. Adaptar a navegação e a leitura às telas menores.
- Priorizar legibilidade, contraste, acessibilidade, hierarquia clara e baixa carga cognitiva. Cada elemento visual deve cumprir uma função comunicacional.
- Organizar a informação para facilitar a aprendizagem e a recuperação de conteúdos. Diferenciar páginas institucionais e subportais temáticos, conectando conteúdos relacionados sem redundância.
- Preservar endereços curtos e compartilháveis. Centralizar materiais no portal quando conveniente e testar o acesso direto aos documentos.

## Evidências e método de trabalho

- Relacionar teoria, evidências e prática. Identificar autoria, referências, créditos e licenças. Conferir a definição, o período e a base de comparação dos indicadores entre os materiais.
- Trabalhar por ciclos. Discutir conceitos, comparar alternativas visuais e funcionais quando pertinente e respeitar o escopo autorizado.
- Versionar alterações, preservar a possibilidade de reversão e verificar o funcionamento e a publicação das entregas. Informar limitações de verificação.
