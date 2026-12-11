# Banco de questões e cobertura V53 — CFS 2/2027

**Revisão:** 11 dez 2026  
**Versão:** V53  
**Status:** 56 questões autorais/similares, com validação automatizada no CI do PR #14.

## Resumo da rodada

A V53 acrescenta **56 questões novas**, 14 por disciplina e duas por cada um dos 28 módulos. Em cada módulo, uma questão é intermediária e outra avançada. Todas possuem quatro alternativas, resposta correta, resolução, habilidade avaliada, erro comum, orientação de revisão e indicação de origem autoral.

A V53 não copia nem adapta enunciados das provas oficiais, de bancos comerciais ou de plataformas externas. O Anexo IV do CFS 2/2027 foi usado para delimitar as competências e orientar os níveis; os contextos, enunciados, valores, alternativas e soluções foram escritos pelo RADAR.

## Inglês: opções diferentes do edital

O Anexo IV separa Inglês em:
- **Opção 1 — Básico:** programa básico aplicável às especialidades listadas nessa opção.
- **Opção 2 — BCT — Intermediário:** programa intermediário para a especialidade de Controle de Tráfego Aéreo.

A V53 registra essa distinção por metadado em cada questão:
- **english-basic:** 7 questões — uma em cada módulo de Inglês, incluindo artigo definido em referência identificável.
- **english-intermediate:** 7 questões — uma em cada módulo de Inglês.

A classificação editorial de dificuldade (intermediária ou avançada) é independente da categoria oficial de Inglês. Por isso, uma questão avançada da coleção english-basic não altera o nível básico prescrito para a Opção 1.

Na prática por módulos e nos simulados, o filtro pode mostrar Opção 1, Opção 2/BCT ou todos os níveis para exploração. Itens antigos sem metadado de escopo continuam disponíveis no modo geral “Todos os níveis”; os filtros Opção 1/Opção 2 exibem apenas questões explicitamente classificadas para aquele programa.

## Conteúdo novo

### Português
Modalização epistêmica e graus de certeza; alusão intertextual; particípios abundantes; derivação parassintética; complemento nominal; oração consecutiva; concordância com pronomes de tratamento e sujeito composto anteposto; regência de favorável; crase em horários; prosopopeia; gradação; tritongo/hiato e proparoxítonas.

### Inglês
Para Opção 1/básico: obrigação versus recomendação em leitura; sufixos -less e -ful; zero conditional; comparativo de adjetivos longos; pedidos com could; otherwise; artigo definido quando o referente já foi identificado no contexto.

Para Opção 2/BCT/intermediário: conclusão qualificada em texto técnico; collocations técnicas; second conditional; which em conjunto limitado; might para possibilidade cautelosa; furthermore; admit + gerund.

### Matemática
Injetividade e sobrejetividade; domínio e imagem de função modular; colinearidade; perpendicularidade por coeficientes angulares; teorema da bissetriz; base média do trapézio; termos gerais de PA e PG; relação de Euler para poliedros; volume de hemisfério; moda e média a partir de frequências; identidade do meio ângulo; arcos côngruos e radianos.

### Física
Velocidade tangencial; aceleração como inclinação do gráfico v-t; gravitação universal; terceira lei de Kepler; capacitores em série; blindagem eletrostática; conservação do momento em recuo/explosão; potência instantânea; barômetro de mercúrio; pressão em camadas de líquidos; condução térmica; dilatação volumétrica; período massa-mola; frequência fundamental de tubo fechado em uma extremidade.

## Validação automatizada

O script scripts/validate-question-bank-v53.mjs verifica:
1. 56 itens e IDs únicos, incluindo ausência de colisão com o banco unificado;
2. vínculo a um dos 28 módulos, com exatamente dois itens por módulo, um intermediário e um avançado;
3. 14 itens por disciplina;
4. sete itens de Inglês english-basic e sete english-intermediate, e ausência desse metadado nas outras disciplinas;
5. quatro alternativas distintas, índice de gabarito válido e limites mínimos de enunciado e resolução;
6. metadados pedagógicos e origem autoral/similar, sem apresentar os itens como oficiais;
7. ausência de subassuntos e enunciados literalmente repetidos em comparação com V46–V52;
8. tabela de 56 respostas de controle, incluindo cálculos representativos.

A validação automatizada apoia a revisão pedagógica, mas não a substitui. A adequação curricular e as resoluções continuam sujeitas a conferência humana.

## Fontes

- **Instruções Específicas CFS 2/2027, Anexo IV:** https://ingresso.eear.fab.mil.br/SOO/editais/CFS%202%202027/ie_21%2005%202026%2014%2012%2022.pdf?concurso=CFS+2+2027
- **Portal oficial EEAR/FAB — CFS 2/2027:** https://ingresso.eear.fab.mil.br/SOO/home/processa_home.php?pagina=1&sigla_conc=CFS+2+2027
- **Arquivo de provas anteriores EEAR:** https://ingresso.eear.fab.mil.br/SOO/home/provas_anteriores.php?sigla_conc=%25

A fonte normativa determina o programa e o nível exigido; o portal oficial é a referência para provas, gabaritos, resultados e retificações. Não se deve supor que a disponibilização pública de um caderno autorize republicação de suas questões.

## Licenças e publicação

A V53 é autoral. Não inclui cópias de questões da FAB/EEAR, Khan Academy, OpenStax, Numbas ou OER Commons. As plataformas externas permanecem como caminhos de estudo externos até que uma licença específica seja identificada para cada recurso e seja compatível com a finalidade do RADAR.

**Conclusão:** V53 amplia a cobertura e separa corretamente os dois níveis oficiais de Inglês sem confundir a dificuldade pedagógica interna com a opção do concurso.
