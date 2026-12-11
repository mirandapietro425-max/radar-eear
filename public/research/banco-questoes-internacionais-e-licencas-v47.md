# Pesquisa aprofundada de fontes internacionais para o banco de questões — V47

**Verificação:** 10/12/2026  
**Objetivo:** identificar plataformas para (a) pesquisa de conteúdo e calibração de dificuldade, (b) consulta por link/API e (c) reutilização de questões em um site que pode exibir anúncios. Esses usos não são equivalentes.

## Conclusão executiva

- **Khan Academy:** excelente referência pedagógica e destino para links externos. Não importar nem reproduzir exercícios em um RADAR com anúncios: os termos padrão tratam exercícios e demais materiais como conteúdo para uso pessoal/não comercial. A exceção depende de licença alternativa expressa para o item ou autorização escrita.
- **Wikipédia/Wikimedia:** fonte útil para pesquisa conceitual e metadados via API. A maioria dos textos da Wikipédia pode ser reutilizada comercialmente sob CC BY-SA 4.0, desde que sejam cumpridas atribuição, indicação das alterações e obrigação ShareAlike. Isso não significa que todas as imagens ou mídias de uma página tenham a mesma licença.
- **Numbas/mathcentre:** a fonte mais promissora para encontrar problemas de Matemática que possam ser adaptados. A licença é escolhida por recurso; abrir a ficha e verificar antes de importar.
- **OpenStax Exercises:** biblioteca de exercícios para Matemática e Ciências. Muitos itens são CC BY, mas o site exige verificar a licença na própria questão. A API exige OAuth ou sessão autenticada; não contornar esse requisito.
- **OER Commons:** excelente mecanismo de descoberta, com classificação de direitos por recurso. CC0, domínio público e CC BY são as opções mais simples; CC BY-SA pode ser usada quando o RADAR aceita publicar a adaptação sob a mesma licença.
- **Não usar para ingestão comercial sem autorização:** conteúdos padrão de CK-12, MIT OpenCourseWare, Khan Academy, WeBWorK OPL (licença padrão) e PhET possuem restrições não comerciais.

## Plataformas e decisão

| Plataforma | Valor pedagógico/técnico | Reutilização | Decisão |
|---|---|---|---|
| [Khan Academy](https://www.khanacademy.org/) | Excelente sequenciamento de habilidades, prática gradual, pistas, feedback e revisão. | Exercícios e materiais normalmente são para uso pessoal/não comercial; CC BY-NC-SA 4.0 é o padrão citado para conteúdo educacional, salvo licença alternativa visível. Anúncios contam como uso comercial. | Usar para observar didática e apontar links. Não copiar, raspar ou incorporar enunciados ao catálogo monetizado. |
| [Wikimedia / Wikipédia](https://www.wikipedia.org/) | Pesquisa ampla para conceitos, terminologia, relações históricas/científicas e referências iniciais. API REST em JSON, incluindo resumo e metadados. | A maioria dos textos segue CC BY-SA 4.0 (algumas páginas ou mídias têm licenças/exceções próprias). Permite uso comercial com atribuição, indicação de mudanças e ShareAlike. | Fonte de pesquisa factual. Se houver adaptação textual direta, registrar a origem, versão, autoria/histórico, licença e publicar a adaptação em licença compatível. Para imagens, conferir cada arquivo no Commons. |
| [Numbas / mathcentre](https://numbas.mathcentre.ac.uk/) | Questões matemáticas interativas; filtros/tags e classificação por habilidade/nível; bom modelo de taxonomia. | A licença é declarada por recurso. CC BY permite reutilização e adaptação comercial com atribuição; outras licenças podem impor ShareAlike ou restrições. | Melhor candidato para curadoria futura de Matemática. Nenhuma questão deve entrar sem ficha individual e registro de licença. |
| [OpenStax Exercises](https://exercises.openstax.org/) | Exercícios organizados por livros/unidades, Matemática e Ciências; documentação de API. | A própria página de copyright informa que muitos exercícios são CC BY, mas também há conteúdo Rice University ou licenciado por terceiros. A licença exata fica na questão. API requer OAuth ou sessão autenticada. Os livros OpenStax seguem CC BY-NC-SA 4.0, o que é diferente da licença de parte dos exercícios. | Candidato para importação de itens identificados como CC BY. Não tratar livro, exercício, imagem e plataforma como um único pacote de licença. Sem automação até haver credenciais e validação item a item. |
| [OER Commons](https://www.oercommons.org/) | Catálogo de recursos por assunto, nível, tipo e licença. | Cada recurso possui sua própria condição de uso. CC0/domínio público/CC BY permitem reutilização comercial nos termos aplicáveis; CC BY-SA exige compartilhar a adaptação sob a mesma licença; NC impede uso comercial; ND não permite adaptações. | Fonte de descoberta. Abrir a ficha completa do material antes de ingestão. |
| [Wikibooks](https://en.wikibooks.org/) | Livros colaborativos com explicações e exercícios de várias áreas. | Em geral CC BY-SA/GFDL, mas exceções devem ser verificadas por página. | Fonte complementar; respeitar ShareAlike, atribuição e eventuais materiais de terceiros. |
| [WeBWorK Open Problem Library](https://github.com/openwebwork/webwork-open-problem-library) | Grande coleção de problemas matemáticos estruturados para avaliação e prática. | A licença padrão do repositório é CC BY-NC-SA 3.0, salvo indicação expressa diferente para um item. | Não copiar para o banco monetizado sob a licença padrão. Utilizar como referência de tópicos ou localizar itens com licença comercial explícita. |
| [CK-12](https://www.ck12.org/) | Conteúdo, simulados e prática de Ciências/Matemática para aprendizagem. | O acordo atual limita materiais curriculares a fins educacionais definidos, proíbe agregadores de distribuí-los em seus próprios serviços e proíbe uso comercial sem permissão expressa por escrito. | Não importar nem agregar. Usar apenas como referência externa quando cabível ou solicitar autorização formal. |
| [MIT OpenCourseWare](https://ocw.mit.edu/) | Problemas, listas e avaliações de nível universitário; útil para elevar o rigor de Matemática e Física. | CC BY-NC-SA 4.0. MIT define comercialização como venda, lucro ou exploração comercial do conteúdo ou de derivados. | Não reutilizar os enunciados/adaptações no RADAR com anúncios. Usar somente como referência pedagógica externa e criar problemas independentes. |
| [PhET](https://phet.colorado.edu/) | Simulações fortes para Física, Química e Matemática. | Simulações regulares seguem CC BY-NC 4.0; a política classifica sites com anúncios como uso comercial. | Link externo para estudo; não integrar nem redistribuir conteúdo sem licença comercial específica. |

## Direitos e critérios operacionais

1. **Não confundir grátis com aberto.** Acesso gratuito, API pública, código open source e licença de conteúdo são permissões diferentes.
2. **A licença pertence ao item.** Registrar título, autoria, URL, licença e versão exatas, data da verificação, mudanças, requisitos de atribuição e link permanente.
3. **CC0/domínio público:** preferência máxima. Ainda assim, verificar direitos independentes de imagens, tabelas e contribuições de terceiros.
4. **CC BY:** apta à reutilização comercial e adaptação, desde que atribua, linke a licença e indique alterações.
5. **CC BY-SA:** permite uso comercial, mas a adaptação deve ser compartilhada sob a mesma licença ou uma compatível. Não presumir que um arquivo proprietário fechado satisfaça essa condição.
6. **CC BY-NC / CC BY-NC-SA:** excluir de um banco associado a anúncios, assinaturas, patrocínios ou outra vantagem comercial, salvo autorização expressa.
7. **CC BY-ND:** não adaptar. Mesmo que a redistribuição sem alterações seja possível, não reformular o enunciado nem extrair um derivado.
8. **API não é licença.** Autenticação, termos, limites, atribuição e direitos de cada item continuam valendo.
9. **Sem scraping proibido.** Não copiar de Khan Academy, CK-12, portais de exercícios ou outros serviços por robôs, scraping de HTML, contorno de login ou extração automatizada.
10. **Questões autorais RADAR:** usar fontes para conferir conceitos, tópicos, terminologia e nível, mas redigir cenário, dados, alternativas e solução de forma própria. Indicar “autoral/similar”; nunca rotular como questão oficial EEAR.

## Pesquisa de conteúdo versus banco de questões

A Wikipédia não é um banco de questões nem uma fonte de gabaritos de prova. Ela é útil como ponto de partida para conceitos e referências; os fatos relevantes precisam ser confirmados em fontes primárias ou materiais didáticos confiáveis. Se um texto da Wikipédia for efetivamente adaptado, sua licença ShareAlike alcança a adaptação do texto. Uma questão inteiramente nova criada a partir de um conceito factual não deve ser apresentada como transcrição da Wikipédia, e a equipe deve manter rastreabilidade de onde verificou o conceito.

A Khan Academy é uma referência particularmente boa para **como ensinar e treinar**: encadeamento de competências, dificuldade progressiva, feedback explicativo e revisão. No entanto, os termos distinguem o código do software Perseus (MIT) do conteúdo dos exercícios (licença própria/padrão não comercial). A licença do editor não libera os itens que ele renderiza.

## Aplicação no lote V47

O lote V47 acrescenta 56 questões próprias, duas para cada uma das 28 microáreas do programa atual. Todas foram marcadas como **intermediárias ou avançadas**. As fontes internacionais foram usadas como referência de estrutura, taxonomia e rigor; os enunciados, dados, opções e soluções são próprios do RADAR. O lote não transcreve itens da Khan Academy, Wikipédia, Numbas, OpenStax, CK-12 ou outras plataformas.

A validação automatizada V47 confere:
- 56 questões, 28 microáreas e 14 por disciplina;
- apenas dificuldade intermediária/avançada;
- quatro alternativas, gabarito válido, explicação e metadados pedagógicos;
- IDs e enunciados únicos;
- uma série de resultados numéricos de controle em Matemática e Física.

## Fontes primárias consultadas

- Khan Academy — Termos de Serviço: https://www.khanacademy.org/about/docs/khan-academy-terms-of-service
- Khan Academy — uso de vídeos, materiais, exercícios e links: https://support.khanacademy.org/hc/en-us/articles/202262954-Can-I-use-Khan-Academy-s-videos-name-materials-links-in-my-project
- Khan Academy — condutas permitidas e proibidas: https://support.khanacademy.org/hc/en-us/articles/42929097425037-What-s-allowed-and-not-allowed-under-Khan-Academy-s-Terms-of-Service
- Khan Academy Perseus (código MIT, separado da licença dos exercícios): https://github.com/Khan/perseus
- Wikimedia — reutilização de conteúdo e atribuição: https://www.mediawiki.org/wiki/Wikimedia_APIs/Content_reuse
- Wikimedia REST API: https://www.mediawiki.org/wiki/Wikimedia_REST_API/en
- Wikimedia Foundation — termos/licenciamento: https://foundation.wikimedia.org/wiki/Terms_of_Use
- Creative Commons — deed CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/deed.en
- Numbas — referência de questões e campo de licença: https://docs.numbas.org.uk/en/latest/question/reference.html
- OpenStax Exercises — direitos por questão: https://exercises.openstax.org/copyright
- OpenStax Exercises — API e OAuth/sessão: https://exercises.openstax.org/api/
- OpenStax — licença dos livros didáticos: https://help.openstax.org/s/article/Licensing-information-of-OpenStax-textbooks
- OER Commons — direitos de uso: https://help.oercommons.org/support/solutions/articles/42000120234-usage-rights
- CK-12 — uso comercial: https://help.ck12.org/hc/en-us/articles/53032403416219-Can-I-Use-CK-12-Content-to-Make-Money
- CK-12 — licença dos materiais curriculares: https://help.ck12.org/hc/en-us/articles/50990257420955-CK-12-Curriculum-Materials-License
- MIT OpenCourseWare — licença e interpretação de uso comercial: https://ocw.mit.edu/pages/privacy-and-terms-of-use/
- WeBWorK OPL — licença: https://github.com/openwebwork/webwork-open-problem-library/blob/main/OPL_LICENSE
- PhET — licenciamento: https://phet.colorado.edu/en/licensing
