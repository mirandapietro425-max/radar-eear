# Pesquisa internacional de bancos de questões — RADAR EEAR V46

Verificação: 10/12/2026.

Este levantamento orienta a curadoria do banco de questões do RADAR EEAR. Ele distingue **plataforma gratuita**, **software de código aberto** e **conteúdo autorizado para redistribuição comercial**: são coisas diferentes. A existência de um banco online não concede, por si só, autorização para copiar seus enunciados.

## Plataformas avaliadas

| Plataforma | O que disponibiliza | Licença e acesso | Decisão para o RADAR |
|---|---|---|---|
| [Numbas / mathcentre](https://numbas.mathcentre.ac.uk/) | Banco público com milhares de testes e questões individuais, sobretudo de Matemática; permite questões aleatorizadas e feedback. | A licença é declarada por recurso/questão. O software Numbas é open source, mas isso não transfere automaticamente a licença do software para o conteúdo. | **Fonte prioritária para curadoria de Matemática.** Importar apenas itens cuja ficha individual permita uso comercial (por exemplo, CC BY) e cumprir atribuição. Itens CC BY-SA exigem compatibilidade/share-alike. |
| [OpenStax Exercises](https://exercises.openstax.org/) | Banco de exercícios de Matemática e Ciências, com busca de exercícios e API. | A página de direitos informa que muitas questões têm licença CC BY, mas cada item deve ser conferido; outros materiais são copyright Rice University ou licenciados por terceiros. A API requer OAuth ou sessão autenticada. A licença dos livros didáticos OpenStax é diferente: CC BY-NC-SA 4.0. | **Fonte prioritária sob curadoria item a item.** Apenas questões identificadas como CC BY (ou licença compatível com o projeto) podem ser consideradas para importação comercial. Não presumir que o livro e o exercício têm a mesma licença. |
| [OER Commons](https://www.oercommons.org/) | Catálogo internacional de recursos educacionais abertos, com filtros por assunto, nível, tipo de material, idioma e licença. | A própria plataforma distingue domínio público, CC BY, CC BY-SA, CC BY-NC, CC BY-NC-SA e CC BY-ND. Os direitos pertencem ao recurso específico; é necessário abrir a ficha e conferir suas condições. | **Fonte de descoberta transversal** para Português, Inglês, Matemática e Física. Priorizar domínio público, CC0 e CC BY; aceitar CC BY-SA apenas quando a obrigação de compartilhar adaptações sob os mesmos termos for atendida. Excluir NC e ND de reprodução/adaptação. |
| [Wikibooks](https://en.wikibooks.org/) | Livros didáticos colaborativos e exercícios em várias disciplinas e idiomas. | A maior parte do texto é CC BY-SA 4.0 e/ou GFDL; há exceções identificadas por página. A reutilização comercial é possível, mas o material derivado deve manter os termos aplicáveis e atribuir os autores. | **Fonte complementar**, especialmente para conceitos e exercícios de base. Não importar sem verificar a licença e a história de cada página; considerar o impacto do share-alike no conjunto redistribuído. |
| [WeBWorK Open Problem Library](https://github.com/openwebwork/webwork-open-problem-library) | Repositório comunitário de problemas, organizado por disciplina e assunto, com forte cobertura de Matemática. | A licença padrão declarada para contribuições é CC BY-NC-SA 3.0, salvo indicação explícita de outra licença pelo autor. | **Não importar para o banco monetizado por padrão.** Usar apenas como referência externa de taxonomia ou itens com licença alternativa explicitamente comercial e verificável. |
| [PhET](https://phet.colorado.edu/en/licensing) | Simulações interativas e atividades para Ciências e Física. | As simulações regulares usam CC BY-NC 4.0; a política considera inclusive sites com anúncios como uso comercial. | **Não incorporar nem redistribuir** simulações, screenshots ou atividades sem autorização comercial específica. Pode permanecer como link externo de estudo. |

## Regras de ingestão

1. **Licença no nível do item:** registrar título, autor, URL de origem, licença exata, versão da licença, data da verificação e alterações realizadas.
2. **CC0/domínio público:** pode ser reutilizado; ainda registrar a origem e verificar se imagens/figuras têm direitos independentes.
3. **CC BY:** pode ser reutilizado comercialmente com atribuição, link para a licença e indicação de alterações.
4. **CC BY-SA:** pode ser reutilizado comercialmente, mas adaptações devem ser compartilhadas sob a mesma licença ou uma compatível. Não misturar silenciosamente com material proprietário.
5. **NC / ND:** não importar nem adaptar para o banco monetizado. Manter apenas referência externa quando apropriado.
6. **APIs e automação:** uma API pública não equivale a licença de redistribuição. Respeitar autenticação, termos, limites e atribuição; não fazer scraping de interfaces ou contornar login.
7. **Questões autorais do RADAR:** fontes internacionais podem orientar cobertura, progressão didática e tipos de habilidade, sem copiar enunciados, alternativas, figuras ou soluções. Identificar claramente essas questões como autorais/similares, e nunca como questões oficiais da EEAR.

## Decisão aplicada nesta rodada

A expansão V46 adiciona 56 questões novas (duas por cada uma das 28 microáreas já existentes) ao banco central usado pelo aplicativo. Elas são **autorais**, não foram copiadas dos catálogos consultados e não são questões oficiais da EEAR. Numbas/mathcentre orienta a curadoria de Matemática; OpenStax Exercises e OER Commons orientam a pesquisa transversal e a organização por habilidade. As plataformas com cláusulas NC não foram usadas para reproduzir conteúdo.

## Fontes primárias de licença e documentação

- OpenStax Exercises — direitos e licença por questão: https://exercises.openstax.org/copyright
- OpenStax Exercises — API, recursos e autenticação: https://exercises.openstax.org/api/
- OpenStax — licença dos livros didáticos: https://help.openstax.org/s/article/Licensing-information-of-OpenStax-textbooks
- Numbas — banco público: https://www.numbas.org.uk/
- Numbas — licença por recurso: https://docs.numbas.org.uk/en/latest/question/reference.html
- OER Commons — direitos de uso: https://help.oercommons.org/support/solutions/articles/42000120234-usage-rights
- OER Commons — filtros de licença: https://help.oercommons.org/support/solutions/articles/42000120386-refine-your-search
- Wikibooks — política de direitos autorais: https://en.wikibooks.org/wiki/Wikibooks:Copyrights
- WeBWorK OPL — licença: https://github.com/openwebwork/webwork-open-problem-library/blob/main/OPL_LICENSE
- PhET — licença e definição de uso comercial: https://phet.colorado.edu/en/licensing
