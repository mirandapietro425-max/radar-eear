# Créditos de mídia

Os assets SVG incluídos no produto são composições locais/diagramas editoriais do projeto, identificados por caminho e entidade.

Campos previstos no sistema:
- `id`
- `src`
- `alt`
- `type`
- `license`
- `author`
- `source`
- `attribution`
- `entityId`

Quando uma imagem externa é usada em uma experiência, a interface deve mostrar a fonte e o status de direitos; quando isso não puder ser comprovado, usa-se placeholder contextual ou asset próprio.


## V57 — pranchas conceituais originais para os guias de estudo

As seis ilustrações abaixo foram desenhadas em SVG para o RADAR EEAR. Não são fotografias, reproduções de obras de terceiros ou imagens oficiais da FAB. Os esquemas são didáticos e não substituem instrumentos, cartas aeronáuticas ou diagramas técnicos certificados.

| Asset | Assunto | Autoria / crédito | Origem e licença |
|---|---|---|---|
| `public/assets/concepts/physics-flight.svg` | Cinemática, trajetória e vetores | RADAR EEAR — arte original | SVG local autoral; sem fonte externa incorporada; reutilização externa não licenciada expressamente |
| `public/assets/concepts/physics-electric.svg` | Campo elétrico e circuito resistivo | RADAR EEAR — arte original | SVG local autoral; sem fonte externa incorporada; reutilização externa não licenciada expressamente |
| `public/assets/concepts/math-complex-plane.svg` | Plano de Argand–Gauss | RADAR EEAR — arte original | SVG local autoral; sem fonte externa incorporada; reutilização externa não licenciada expressamente |
| `public/assets/concepts/math-functions.svg` | Funções e gráficos | RADAR EEAR — arte original | SVG local autoral; sem fonte externa incorporada; reutilização externa não licenciada expressamente |
| `public/assets/concepts/portuguese-syntax.svg` | Análise sintática | RADAR EEAR — arte original | SVG local autoral; frase demonstrativa criada para o projeto |
| `public/assets/concepts/english-reading.svg` | Estratégias de reading | RADAR EEAR — arte original | SVG local autoral; texto demonstrativo criado para o projeto |

### Referências visuais consultadas

As páginas abaixo foram consultadas como referência didática de representação científica; nenhuma imagem foi copiada ou embutida nos SVGs autorais:

- NASA Science — [Wavelength Comparison](https://science.nasa.gov/asset/hubble/wavelength-comparison/), referência de hierarquia e escala visual para espectros.
- NASA Goddard — [Electromagnetic Spectrum](https://imagine.gsfc.nasa.gov/science/toolbox/emspectrum2.html), referência conceitual para o conteúdo de radiação eletromagnética.

**Acessibilidade:** os SVGs incluem título e descrição no próprio arquivo; o cadastro `content-guides-v45.ts` fornece texto alternativo específico para cada arte.


## V58 — diagramas conceituais contextualizados nos guias

| Asset | Assunto | Autoria / crédito | Uso |
|---|---|---|---|
| `public/assets/concepts/math-spatial-geometry.svg` | Prisma, cilindro e cone | RADAR EEAR — arte original | Geometria espacial; alturas e raios esquemáticos. |
| `public/assets/concepts/math-unit-circle.svg` | Círculo trigonométrico | RADAR EEAR — arte original | Seno e cosseno como coordenadas. |
| `public/assets/concepts/physics-wave-interference.svg` | Superposição e interferência | RADAR EEAR — arte original | Comparação de interferência construtiva e destrutiva ideal. |
| `public/assets/concepts/physics-optics-rays.svg` | Reflexão, refração e lente | RADAR EEAR — arte original | Raios simplificados; não estão em escala. |
| `public/assets/concepts/physics-thermo-engine.svg` | Máquina térmica e ciclo P–V | RADAR EEAR — arte original | Balanço de calor e trabalho em modelo idealizado. |

As imagens são inseridas no corpo dos guias por Markdown local `![descrição](/assets/concepts/arquivo.svg)`. O leitor renderiza cada figura com `loading="lazy"`, `decoding="async"`, legenda e texto alternativo a partir da descrição do documento.

## Acervos conceituais pesquisados — candidatos para curadoria futura

- **NASA Scientific Visualization Studio — The Electromagnetic Spectrum:** https://science.nasa.gov/svs/the-electromagnetic-spectrum/ — animação/quadros para explicar comprimento de onda, frequência e regiões do espectro.
- **NASA Science — Wavelength Comparison:** https://science.nasa.gov/asset/hubble/wavelength-comparison/ — infográfico comparativo de escala de comprimento de onda.
- **NASA Advanced Supercomputing — Scientific Visualization Gallery:** https://www.nas.nasa.gov/pubs/gallery.html — visualizações de aerodinâmica, escoamento, ondas de choque e simulações computacionais. A galeria identifica autores e centros em cada item.
- **NASA Science — From Energy to Image:** https://science.nasa.gov/ems/04_energytoimage/ — explica como detectores transformam energia eletromagnética em dados e imagens.

**Condições de uso dos acervos NASA:** a agência declara que, em regra, seus materiais públicos podem ser reproduzidos observando as diretrizes; materiais com copyright de terceiros, música, pessoas identificáveis e marcas/logotipos exigem cuidados específicos. A NASA deve ser reconhecida como fonte, sem sugerir endosso institucional do RADAR. Conferir a página do item e as [diretrizes de mídia da NASA](https://www.nasa.gov/nasa-brand-center/) antes de baixar, incorporar ou redistribuir um arquivo. Nesta versão, esses acervos são referências de curadoria; os SVGs listados acima são criações próprias e não incorporam arquivos NASA.
