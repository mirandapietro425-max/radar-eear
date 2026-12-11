# Banco V52 e política de fontes — CFS 2/2027

**Revisão:** 11 dez 2026  
**Versão do banco:** V52  
**Status editorial:** questões autorais/similares; validação automatizada no CI do PR #14.

## O que foi adicionado

A V52 contém **56 questões novas**, distribuídas em quatro disciplinas e 28 módulos. Cada módulo recebe exatamente uma questão intermediária e uma avançada (14 questões por disciplina). A versão foi integrada ao banco unificado usado pelo hub, pelos filtros e pelos simulados.

A rodada inclui:
- Português: pressuposição aspectual, distinção entre dado e avaliação, plural de compostos, vocativo, aposto, concordância percentual e obrigado, regência de preferir/simpatizar, catacrese, paronomásia e hiato.
- Inglês: quantificadores e limites de evidência, raise/rise, borrow/lend, past perfect continuous, future continuous, one/ones, indefinite pronouns, be supposed to, had better, as soon as, so as to, say/tell e offer.
- Matemática: produto de complexos, inversa de matriz 2×2, ponto médio, reta por dois pontos, Teorema de Tales, área de trapézio, máximo de função quadrática, crescimento composto, prisma, tetraedro regular, esperança, coeficiente de variação, período/amplitude e imagem de função cosseno.
- Física: lançamento oblíquo, soma vetorial de velocidades, normal em elevador, terceira lei de Newton, potencial de carga puntiforme, energia do capacitor, conservação de energia, trabalho centrípeto, manômetro em U, vasos comunicantes, Carnot, processo isotérmico e batimentos/óptica.

O material de teoria correspondente está no arquivo public/content/referencias/aprofundamento-v52-cfs2-2027.md e é recuperável pela camada RAG da IA do RADAR. Não substitui os 28 guias principais.

## Origem e validação

Os itens foram redigidos pelo RADAR. Não são questões oficiais da FAB/EEAR. Não foram copiados de Khan Academy, OpenStax, Numbas, OER Commons ou de portais de prova. O programa do Anexo IV e os guias locais definem as habilidades; a pesquisa externa foi usada para identificar trilhas e verificar limites de uso, não para transcrever conteúdo.

O script scripts/validate-question-bank-v52.mjs verifica:
1. 56 IDs únicos e integração no banco unificado;
2. dois itens em cada um dos 28 módulos, sendo um intermediário e um avançado;
3. 14 itens em cada disciplina;
4. quatro alternativas distintas, índice de gabarito válido, resolução e metadados pedagógicos;
5. origem autoral/similar e indicação expressa de que o item não é oficial;
6. ausência de enunciados ou subassuntos literalmente repetidos em relação às versões V46–V51;
7. gabaritos de controle em operações e conceitos representativos.

A validação automatizada não substitui revisão humana de conteúdo. Cálculos, terminologia e enquadramento no programa devem continuar sujeitos a revisão pedagógica independente.

## Fontes oficiais e trilhas externas

### EEAR/FAB — fonte primária
- Portal oficial do CFS 2/2027: https://ingresso.eear.fab.mil.br/SOO/home/processa_home.php?pagina=1&sigla_conc=CFS+2+2027
- Prova/gabarito provisório código 61 (publicação de 24 nov 2026): https://ingresso.eear.fab.mil.br/SOO/escolaridade/CFS%202%202027/prova_cfs%202%202027_cod_61_24%2011%202026%2009%2021%2025.pdf?concurso=CFS+2+2027
- Prova/gabarito provisório código 88 (publicação de 24 nov 2026): https://ingresso.eear.fab.mil.br/SOO/escolaridade/CFS%202%202027/prova_cfs%202%202027_cod_88_24%2011%202026%2009%2022%2048.pdf?concurso=CFS+2+2027

Em 10 dez 2026, o portal oficial listava gabaritos oficiais para códigos 61, 63, 65, 80, 84 e 88 e análises das fichas de questionamento de Português, Inglês, Matemática e Física. Para o documento final vigente, retificação ou análise de recurso, abrir o portal do concurso em vez de confiar no gabarito provisório.

**Regra:** disponibilização pública para consulta não equivale a licença para republicar o caderno, reproduzir integralmente questões ou usar imagens/logotipos oficiais.

### Khan Academy
- Site: https://pt.khanacademy.org/
- Termos e orientações de uso: https://support.khanacademy.org/hc/en-us

**Uso no RADAR:** link externo. Não raspar, copiar, incorporar exercícios ou usar conteúdo/dados da plataforma para treinar, testar ou melhorar sistemas de IA sem autorização. Os termos restringem também usos comerciais; um portal com publicidade precisa avaliar esse enquadramento. A V52 não contém conteúdo da Khan Academy.

### OpenStax
- Exercícios e direitos por item: https://exercises.openstax.org/copyright
- Informação de licenciamento dos livros: https://help.openstax.org/s/article/What-is-the-license-for-OpenStax-textbooks

**Uso no RADAR:** não assumir uma licença uniforme para o banco de exercícios. A página de copyright pede verificação dos direitos no nível do item. Os livros usam em geral CC BY-NC-SA, o que não deve ser presumido como autorização para republicação comercial ou em site monetizado por anúncios. Link externo até que uma licença compatível esteja confirmada por questão.

### Numbas / mathcentre
- Banco: https://numbas.mathcentre.ac.uk/
- Licenciamento: https://docs.numbas.org.uk/en/latest/licensing.html

**Uso no RADAR:** a licença é definida por recurso. Reutilizar apenas uma questão cuja licença individual permita a finalidade do site, por exemplo CC BY, com atribuição e cumprimento das condições. Não tratar todo o catálogo como CC BY.

### OER Commons
- Catálogo: https://www.oercommons.org/

**Uso no RADAR:** usar para descobrir recursos e abrir a ficha original. Conferir licença, autoria, versão e permissões de cada item; “gratuito” ou “acessível” não equivale a autorização de cópia.

## Política de publicação

Até que uma questão externa tenha licença individual compatível, atribuição, registro de origem e revisão técnica, o RADAR deve:
- manter apenas um link externo para o recurso;
- criar questões originais próprias para os simulados;
- registrar a origem e a licença por questão no momento de qualquer futura incorporação;
- não misturar questões oficiais, licenciadas e autorais sob um único rótulo.

**Conclusão editorial:** V52 amplia a prática própria do RADAR sem transformar catálogos públicos em conteúdo reutilizável por presunção.
