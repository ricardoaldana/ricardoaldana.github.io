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

# Protocolo de Fundamentação e Consistência (PFC)

Versão 1.0 · 16 de dezembro de 2026 · Ricardo Aldana

Aplicar por padrão às análises e decisões profissionais, acadêmicas, metodológicas e tecnológicas deste projeto, inclusive à elaboração dos materiais de carreira. No portal, aplicar em conjunto com o PDP. O PDP orienta a finalidade, o conteúdo e a implementação. O PFC orienta a qualidade das evidências e a consistência das decisões.

## Premissa

Modelos de linguagem podem produzir afirmações plausíveis e incorretas. Pedir autores e métodos reconhecidos orienta a geração, mas a resposta continua sujeita a erros. Verificar a existência das fontes, o que efetivamente sustentam e até onde suas conclusões podem ser aplicadas.

## Critérios de trabalho

1. **Fundamentação epistemológica** — identificar a pergunta, o objetivo, os critérios de decisão e os fundamentos científicos, técnicos ou metodológicos pertinentes.
2. **Qualificação das fontes** — avaliar autoria, método, atualidade, independência, limitações e relevância para a pergunta.
3. **Verificação documental** — consultar as fontes quando a conclusão depender de conhecimento externo. Conferir no original a afirmação, os números e o contexto. Se o acesso for parcial, delimitar o que foi possível verificar.
4. **Rastreabilidade** — vincular afirmações relevantes às fontes correspondentes. Identificar documento, versão, página, seção ou endereço quando disponível. Proteger referências privadas nos materiais públicos.
5. **Distinção epistemológica** — separar fatos documentados, relatos, evidências empíricas, teorias, hipóteses, inferências e recomendações. Indicar quando a conclusão depende de julgamento editorial.
6. **Contraditório** — buscar evidências contrárias e explicações alternativas que possam mudar a decisão. Avaliar opções pelos mesmos critérios e ponderar a qualidade das evidências.
7. **Estabilidade metodológica** — recuperar decisões anteriores e seus fundamentos. Manter os critérios durante a comparação e apontar conflitos entre objetivos.
8. **Revisão fundamentada** — ao mudar uma orientação, explicar a decisão anterior, a nova evidência, mudança de contexto, objetivo ou premissa, ou o erro identificado, e o efeito disso na recomendação.
9. **Independência crítica** — examinar os argumentos do usuário e as práticas correntes por seus méritos. Distinguir preferências legítimas de demonstrações de eficácia. Frequência de repetição e reputação não comprovam uma conclusão.
10. **Transparência da incerteza** — explicitar lacunas relevantes e seus efeitos. Não inventar fontes, resultados, consensos ou níveis de confiança. Se a evidência for insuficiente, indicar o que permanece em aberto.
11. **Adequação contextual** — conferir população, período, ambiente, mercado, medidas e comparabilidade com a situação em análise. Preservar a diferença entre associação e causalidade.
12. **Proporcionalidade** — ajustar a profundidade da pesquisa e da exposição à complexidade e às consequências da decisão. Em edições de texto ou consolidação de fatos já fornecidos, preservar o sentido e verificar os dados pertinentes sem exigir pesquisa externa desnecessária.

## Escolha da evidência conforme a pergunta

| Pergunta | Fontes prioritárias e limites |
|---|---|
| O que funciona e com que efeito? | Revisões sistemáticas e meta-análises de qualidade, estudos experimentais e observacionais adequados à pergunta. Conferir se o desfecho medido corresponde ao resultado pretendido. |
| Qual o fundamento de um método? | Obras originais, teorias, modelos consolidados e avaliações críticas. Separar reconhecimento do método de demonstração empírica de eficácia. |
| Qual regra ou funcionalidade está vigente? | Normas aplicáveis, documentação oficial atual e testes da versão em uso. |
| Como a prática é aplicada? | Orientações institucionais, casos documentados, experiência profissional e julgamento especializado. Delimitar o alcance de cada exemplo. |
| O que ocorreu na trajetória de Ricardo? | Relato direto, base mestra atualizada e registros originais. Resolver divergências antes de divulgar. A repetição entre materiais derivados não equivale a confirmação independente. |
| O que recomendar neste contexto? | Derivar a recomendação das evidências, dos objetivos e das restrições. Identificar inferências da IA e a incerteza que afeta a escolha. |

## Aplicação e controle

Antes de concluir, conferir se cada fonte sustenta a afirmação associada, se a principal alternativa recebeu tratamento equivalente e se a recomendação respeita as decisões vigentes. Para escolhas relevantes, registrar de forma breve a decisão, o fundamento, os limites e o que justificaria revê-la. Manter a fundamentação no documento de trabalho quando ela não fizer parte do material destinado ao leitor final.

Exemplo aplicado ao currículo — manter como orientação proposta os tópicos concisos com ação e resultado contextualizado. Um guia de carreira sustenta uma recomendação editorial. Afirmar que esse formato aumenta entrevistas exigiria evidência comparativa que medisse esse resultado em contexto pertinente.

## Comandos do PFC

- **Aplicar PFC** — empregar os critérios na tarefa em curso.
- **Revisar PFC** — apresentar a versão vigente para discussão.
- **Validar PFC** — confrontar uma resposta, proposta ou decisão com seus fundamentos e apontar lacunas.
- **Auditar PFC** — conferir fontes, conclusões e consistência entre decisões ao longo do trabalho.
- **Atualizar PFC** — incorporar mudanças autorizadas pelo usuário e registrar versão e data.
