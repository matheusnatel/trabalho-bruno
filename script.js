const intro = document.getElementById('start-form');
const quiz = document.getElementById('quiz');
const questionText = document.getElementById('question-text');
const answersDiv = document.getElementById('answers');
const nextButton = document.getElementById('next-button');
const result = document.getElementById('result');

let currentQuestionIndex = 0;
let score = 0;
let currentQuestionsSet = [];

// Suas perguntas organizadas aqui:
const questionsSets = {
  portugues3serie:  [
  {
    context: `Para responder às questões 1 e 2, leia a crônica “Anúncio de João Alves”, de Carlos Drummond de Andrade (1902-1987), publicada originalmente em 1954.

Figura o anúncio em um jornal que o amigo me mandou, e está assim redigido:

À procura de uma besta
A partir de 6 de outubro do ano cadente, sumiu-me uma besta vermelho-escura com os seguintes característicos:
– calçada e ferrada de todos os membros locomotores;
– um pequeno quisto na base da orelha direita;
– crina dividida em duas seções em consequência de um golpe, cuja extensão pode alcançar de quatro a seis centímetros, produzido por jumento.

Essa besta, muito domiciliada nas cercanias deste comércio, é muito mansa e boa de sela, e tudo me induz ao cálculo de que foi roubada, assim que hão sido falhas todas as indagações.

Quem, pois, apreendê-la em qualquer parte e a fizer entregue aqui, ou pelo menos notícia exata ministrar, será razoavelmente remunerado.

Itambé do Mato Dentro, 19 de novembro de 1899.
(a) João Alves Júnior

Cinquenta e cinco anos depois, prezado João Alves Júnior, tua besta vermelho-escura, mesmo que tenha aparecido, já é pó no pó. E tu mesmo, se não estou enganado, repousas suavemente no pequeno cemitério de Itambé.

Mas teu anúncio continua um modelo no gênero — se não para ser imitado, ao menos como objeto de admiração literária.

Reparo, antes de tudo, na limpeza de tua linguagem. Não escreveste apressada e toscamente, como seria de esperar de tua condição rural. Pressa, não a tiveste, pois o animal desapareceu a 6 de outubro, e só a 19 de novembro recorreste à Cidade de Itabira.

Antes, procedeste a indagações. Falharam. Formulaste, depois, um raciocínio: houve roubo. Só então pegaste da pena, e traçaste um belo e nítido retrato da besta.

Não disseste que todos os seus cascos estavam ferrados; preferiste dizê-lo “de todos os seus membros locomotores”. Nem esqueceste esse pequeno quisto na orelha, e essa divisão da crina em duas seções, que teu zelo naturalista e histórico atribuiu com segurança a um jumento.

Por ser “muito domiciliada nas cercanias deste comércio”, isto é, do povoado e sua feirinha semanal, inferiste que não teria fugido, mas antes foi roubada. Contudo, não o afirmas em tom peremptório: “tudo me induz a esse cálculo”.

Revelas aí a prudência mineira, que não avança (ou não avançava) aquilo que não seja a evidência mesma. É cálculo, raciocínio, operação mental e desapaixonada como qualquer outra, e não denúncia formal.

Finalmente — deixando de lado outras excelências de tua prosa útil — a declaração final: quem a apreender ou pelo menos “notícia exata ministrar”, será “razoavelmente remunerado”. Não prometes recompensa tentadora; não fazes praça de generosidade ou largueza; acenas com o razoável, com a justa medida das coisas, que deve prevalecer mesmo no caso de bestas perdidas e entregues.

Já é muito tarde para sairmos à procura de tua besta, meu caro João Alves do Itambé. Entretanto, essa criação volta a existir, porque soubeste descrevê-la com decoro e propriedade, num dia remoto, e o jornal a guardou, e alguém hoje a descobre — e muitos outros são informados da ocorrência.

Se lesses os anúncios de objetos e animais perdidos, na imprensa de hoje, ficarias triste. Já não há essa precisão de termos e essa graça no dizer, nem essa moderação, nem essa atitude crítica.

Não há, sobretudo, esse amor à tarefa bem-feita, que se pode manifestar até mesmo num anúncio de besta sumida.

`,
    question: "Na crônica, João Alves é descrito como",
    options: [
      "rústico e mesquinho",
      "calculista e interesseiro",
      "generoso e precipitado",
      "sensato e meticuloso",
      "ingênuo e conformado"
    ],
    answer: 3
  },
  {
    context: `Para responder às questões 1 e 2, leia a crônica “Anúncio de João Alves”, de Carlos Drummond de Andrade (1902-1987), publicada originalmente em 1954.

Figura o anúncio em um jornal que o amigo me mandou, e está assim redigido:

À procura de uma besta
A partir de 6 de outubro do ano cadente, sumiu-me uma besta vermelho-escura com os seguintes característicos:
– calçada e ferrada de todos os membros locomotores;
– um pequeno quisto na base da orelha direita;
– crina dividida em duas seções em consequência de um golpe, cuja extensão pode alcançar de quatro a seis centímetros, produzido por jumento.

Essa besta, muito domiciliada nas cercanias deste comércio, é muito mansa e boa de sela, e tudo me induz ao cálculo de que foi roubada, assim que hão sido falhas todas as indagações.

Quem, pois, apreendê-la em qualquer parte e a fizer entregue aqui, ou pelo menos notícia exata ministrar, será razoavelmente remunerado.

Itambé do Mato Dentro, 19 de novembro de 1899.
(a) João Alves Júnior

Cinquenta e cinco anos depois, prezado João Alves Júnior, tua besta vermelho-escura, mesmo que tenha aparecido, já é pó no pó. E tu mesmo, se não estou enganado, repousas suavemente no pequeno cemitério de Itambé.

Mas teu anúncio continua um modelo no gênero — se não para ser imitado, ao menos como objeto de admiração literária.

Reparo, antes de tudo, na limpeza de tua linguagem. Não escreveste apressada e toscamente, como seria de esperar de tua condição rural. Pressa, não a tiveste, pois o animal desapareceu a 6 de outubro, e só a 19 de novembro recorreste à Cidade de Itabira.

Antes, procedeste a indagações. Falharam. Formulaste, depois, um raciocínio: houve roubo. Só então pegaste da pena, e traçaste um belo e nítido retrato da besta.

Não disseste que todos os seus cascos estavam ferrados; preferiste dizê-lo “de todos os seus membros locomotores”. Nem esqueceste esse pequeno quisto na orelha, e essa divisão da crina em duas seções, que teu zelo naturalista e histórico atribuiu com segurança a um jumento.

Por ser “muito domiciliada nas cercanias deste comércio”, isto é, do povoado e sua feirinha semanal, inferiste que não teria fugido, mas antes foi roubada. Contudo, não o afirmas em tom peremptório: “tudo me induz a esse cálculo”.

Revelas aí a prudência mineira, que não avança (ou não avançava) aquilo que não seja a evidência mesma. É cálculo, raciocínio, operação mental e desapaixonada como qualquer outra, e não denúncia formal.

Finalmente — deixando de lado outras excelências de tua prosa útil — a declaração final: quem a apreender ou pelo menos “notícia exata ministrar”, será “razoavelmente remunerado”. Não prometes recompensa tentadora; não fazes praça de generosidade ou largueza; acenas com o razoável, com a justa medida das coisas, que deve prevalecer mesmo no caso de bestas perdidas e entregues.

Já é muito tarde para sairmos à procura de tua besta, meu caro João Alves do Itambé. Entretanto, essa criação volta a existir, porque soubeste descrevê-la com decoro e propriedade, num dia remoto, e o jornal a guardou, e alguém hoje a descobre — e muitos outros são informados da ocorrência.

Se lesses os anúncios de objetos e animais perdidos, na imprensa de hoje, ficarias triste. Já não há essa precisão de termos e essa graça no dizer, nem essa moderação, nem essa atitude crítica.

Não há, sobretudo, esse amor à tarefa bem-feita, que se pode manifestar até mesmo num anúncio de besta sumida.

`,
    question: "O humor presente na crônica decorre, entre outros fatores, do fato de o cronista",
    options: [
      "debruçar-se sobre um antigo anúncio de besta desaparecida.",
      "esforçar-se por ocultar a condição rural do autor do anúncio.",
      "duvidar de que o autor do anúncio seja mesmo João Alves.",
      "empregar o termo “besta” em sentido também metafórico.",
      "acreditar na possibilidade de se recuperar a besta de João Alves."
    ],
    answer: 0
  },
  {
    context: `Leia o trecho abaixo, retirado de um artigo de opinião, e responda ao que se pede.

A dificuldade de estabelecer e manter relacionamentos intergeracionais
Neste último fim de semana, li no UOL algo que me interessou:
“Veto de crianças em casamento é moda, mas pode pegar mal para noivos.”

Ao ler a reportagem, fiquei sabendo que muitos noivos não querem a presença de crianças na cerimônia de seu casamento e que deixam isso muito claro no convite.

[...]

Ao ler a reportagem citada, não fiquei surpresa. Faz tempo que temos tido dificuldade de estabelecer e manter relacionamentos intergeracionais e que temos retirado de situações públicas as crianças e os velhos, principalmente. Temos, portanto, um bom convite à reflexão sobre o estilo de vida que temos adotado.

[...]

As famílias enfrentam dificuldades de convivência devido, em parte, a essa nossa dificuldade de relacionamento intergeracional. Muitos pais não conseguem ensinar aos filhos de idades diferentes a convivência respeitosa e amigável entre eles.

Empresas também enfrentam o desafio de formar equipes de trabalho com a presença de colegas com idades distantes:
– os mais velhos não compreendem os mais jovens e os criticam;
– e estes não sabem muito bem como integrar-se com os mais experientes e mais velhos do que eles em uma mesma tarefa.

Fica bem mais difícil viver dessa maneira, segregados em grupos etários. Por isso, podemos e precisamos mudar algumas de nossas concepções sobre a vida.

Primeiramente, é preciso lembrar:
todos fomos crianças, e todos seremos velhos.

[...]`,
    question: "De acordo com a leitura do artigo, é possível concluir que a tese defendida pela articulista é a de que é preciso:",
    options: [
      "formar equipes de trabalho com a presença de pessoas mais jovens e mais experientes.",
      "refletir sobre as dificuldades de convivência familiar.",
      "refletir sobre os relacionamentos intergeracionais em nossa sociedade.",
      "reconhecer as dificuldades dos relacionamentos intergeracionais."
    ],
    answer: 2
  },
  {
    context: `10 anos de “hashtag”: a ferramenta que mobiliza a internet
A “hashtag”, ícone das redes sociais, celebrou em 2017 seus primeiros 10 anos de uso no acompanhamento dos grandes eventos mundiais, com um efeito de mobilização e expressão de emoção e humor.

A palavra-chave precedida pelo símbolo do jogo da velha (#) foi popularizada pelo Twitter, antes de ser incorporada por outras redes sociais.

A invenção foi de Chris Messina, designer americano especialista em redes sociais. Em 23 de agosto de 2007, o usuário intensivo do Twitter propôs, em um tuíte, usar o jogo da velha para reagrupar mensagens sobre um mesmo assunto.

Ele lançou, então, a primeira hashtag:
#barcamp, sobre oficinas participativas dedicadas à inovação na web.

O compartilhamento das palavras-chave — que já são citadas 125 milhões de vezes por dia no mundo — já serviu de trampolim para mobilizações em massa.

Alguns slogans que tiveram grande efeito mobilizador foram:

#BlackLivesMatter (Vidas Negras Importam), após a morte de vários cidadãos americanos negros pela polícia;

#OccupyWallStreet (Ocupem Wall Street), referente ao movimento que acampou no coração de Manhattan para denunciar os abusos do capitalismo.`,
    question: "Ao descrever a história e os exemplos de utilização da hashtag, o texto evidencia que",
    options: [
      "a incorporação desse recurso expressivo pela sociedade impossibilita a manutenção de seu uso original.",
      "a incorporação desse recurso expressivo pela sociedade o flexibilizou e o potencializou.",
      "a incorporação pela sociedade caracterizou esse recurso expressivo de forma definitiva.",
      "esse recurso expressivo se tornou o principal meio de mobilização social pela internet.",
      "esse recurso expressivo precisou de uma década para ganhar notabilidade social."
    ],
    answer: 1
  },
  {
    context: `Uma tuiteratura?
As novidades sobre o Twitter já não cabem em 140 toques.

Informações vindas dos EUA dão conta de que a marca de 100 milhões de adeptos acaba de ser alcançada e que a Biblioteca do Congresso, um dos principais templos da palavra impressa, vai guardar em seu arquivo todos os tweets — ou seja, as mensagens do microblog.

No Brasil, o fenômeno não chega a tanto, mas já somos o segundo país com o maior número de tuiteiros.

Também aqui o Twitter está sendo aceito em territórios antes exclusivos do papel. A própria Academia Brasileira de Letras abriu um concurso de microcontos para textos com apenas 140 caracteres.

Também se fala das possibilidades literárias desse meio que se caracteriza pela concisão. Já há até um neologismo, “tuiteratura”, para indicar os:

“enunciados telegráficos com criações originais, citações ou resumos de obras impressas.”

Por ora, pergunto — como se estivesse tuitando:
Querer fazer literatura com palavras de menos não é pretensão demais?`,
    question: "Neste contexto de inovações linguísticas, a linguagem do Twitter apresenta como característica relevante",
    options: [
      "a concisão relativa ao texto ao adotar como regra o uso de uma quantidade predefinida de toques.",
      "a frequência de neologismos criados com a finalidade de tornar a mensagem mais popular.",
      "o uso de expressões exclusivas da nova forma literária para substituir palavras usuais do português.",
      "o emprego de palavras pouco usuais no dia a dia para reafirmar a originalidade e o espírito crítico dos usuários desse tipo de rede social.",
      "o uso de palavras e expressões próprias da mídia eletrônica para restringir a participação de usuários."
    ],
    answer: 0
  },
  {
    context: ``,
    question: "Qual das seguintes alternativas melhor descreve o gênero textual crônica?",
    options: [
      "A crônica se concentra na apreensão pessoal do cotidiano, proporcionando uma visão única e subjetiva do mundo.",
      "A crônica adota uma perspectiva política e social, explorando questões profundas da literatura marginal e da periferia.",
      "A crônica é conhecida pela manifestação livre e subjetiva do eu lírico e por não ter foco em questões cotidianas.",
      "A crônica apresenta a múltipla perspectiva da vida humana e social, sem ênfase na visão pessoal do autor.",
      "A crônica é estruturada de forma semelhante ao romance, com uma trama complexa e personagens bem desenvolvidos."
    ],
    answer: 0
  },
  {
    context: ``,
    question: "Sobre a crônica e a literatura marginal, pode-se afirmar que",
    options: [
      "as crônicas focam experiências pessoais e cotidianas, e a literatura marginal se caracteriza pela independência e pela informalidade na produção.",
      "tanto a crônica quanto a literatura marginal compartilham uma abordagem subjetiva e pessoal, destacando as vivências individuais dos autores.",
      "a crônica é um gênero literário predominantemente associado a autores renomados, enquanto a literatura marginal é caracterizada por escritores desconhecidos.",
      "a literatura marginal é conhecida por sua preocupação com questões políticas e sociais, enquanto a crônica é frequentemente apolítica.",
      "a crônica e a literatura marginal não apresentam diferenças significativas em suas características literárias e estilísticas; além disso, ambas tratam de temas políticos."
    ],
    answer: 0
  },
  {
    context: `De quem são os meninos de rua?
Eu, na rua, com pressa, e o menino segurou no meu braço, falou qualquer coisa que não entendi.

Fui logo dizendo que não tinha, certa de que ele estava pedindo dinheiro.
Não estava. Queria saber a hora.

Talvez não fosse um Menino De Família, mas também não era um Menino De Rua.
É assim que a gente divide:

Menino De Família é aquele bem-vestido, com tênis da moda e camiseta de marca, que usa relógio — e a mãe dá outro se o dele for roubado por um Menino De Rua.

Menino De Rua é aquele que, quando a gente passa perto, segura a bolsa com força porque pensa que ele é pivete, trombadinha, ladrão.

`,
    question: "Esse fragmento de crônica aborda principalmente o preconceito relacionado",
    options: [
      "ao gênero.",
      "à orientação sexual.",
      "à idade.",
      "à aparência física.",
      "à classe social."
    ],
    answer: 4
  },
  {
    context: `De quem são os meninos de rua?
Eu, na rua, com pressa, e o menino segurou no meu braço, falou qualquer coisa que não entendi.

Fui logo dizendo que não tinha, certa de que ele estava pedindo dinheiro.
Não estava. Queria saber a hora.

Talvez não fosse um Menino De Família, mas também não era um Menino De Rua.
É assim que a gente divide:

Menino De Família é aquele bem-vestido, com tênis da moda e camiseta de marca, que usa relógio — e a mãe dá outro se o dele for roubado por um Menino De Rua.

Menino De Rua é aquele que, quando a gente passa perto, segura a bolsa com força porque pensa que ele é pivete, trombadinha, ladrão.

`,
    question: "No trecho “Eu, na rua, com pressa, e o menino segurou no meu braço”, a ordem dos constituintes da sentença cria um efeito específico. Qual é esse efeito?",
    options: [
      "Ênfase no sujeito da ação.",
      "Ênfase no objeto da ação.",
      "Ênfase no local da ação.",
      "Ênfase no tempo da ação.",
      "Ênfase na fala do menino."
    ],
    answer: 2
  },
  {
    context: `De quem são os meninos de rua?
Eu, na rua, com pressa, e o menino segurou no meu braço, falou qualquer coisa que não entendi.

Fui logo dizendo que não tinha, certa de que ele estava pedindo dinheiro.
Não estava. Queria saber a hora.

Talvez não fosse um Menino De Família, mas também não era um Menino De Rua.
É assim que a gente divide:

Menino De Família é aquele bem-vestido, com tênis da moda e camiseta de marca, que usa relógio — e a mãe dá outro se o dele for roubado por um Menino De Rua.

Menino De Rua é aquele que, quando a gente passa perto, segura a bolsa com força porque pensa que ele é pivete, trombadinha, ladrão.

`,
    question: "Na oração “a mãe dá outro se o dele for roubado por um Menino De Rua”, o trecho em destaque expressa",
    options: [
      "o sujeito que sofre a ação verbal.",
      "o objeto da ação verbal.",
      "o agente que pratica a ação verbal.",
      "o lugar onde se passa a ação verbal.",
      "a ação verbal narrada."
    ],
    answer: 2
  }
  ],


  matematica3serie: [
    {
      question: "Quanto é 7 x 8?",
      options: ["54", "56", "64", "52"],
      answer: 1
    },
    {
      question: "Quanto é 25% de 200?",
      options: ["25", "40", "50", "20"],
      answer: 2
    },
    {
      question:"1. Se é um número real tal que -2 < x < 3, quais das seguintes afirmações é verdadeira?",
      options: ["a)x pode ser igual a 3", "b)x pode ser igual a -2", "c)x pode ser igual a 4", "d)x pode ser igual a 0"],
      answer: 3
    },
   {
    question: "2. Qual é a coordenada x do ponto A no plano cartesiano sabendo que ele está localizado no quadrante II",
    options: ["a) Positiva.", "b) Negativa.", "c) Zero.", "d) Não pode ser determinada."],
      answer: 1
    },
    {
      question: "3. Dado um segmento de reta AB cujas extremidades estão nas coordenadas A (1, 3) e B (– 5, – 6), quais são as coordenadas do seu ponto médio?",
      options: ["a) M = (– 1,5; – 2)", "b) M = (– 2; – 1,5)", "c) M = (2; 1,5)", "d) M = (1,5; 2)"],
      answer: 1
    },
   {
      question: "4. Maria ganha um salário de R$ 3 000,00 por mês. Ela recebeu um aumento de 20%. Qual será o novo salário de Maria?",
      options: ["a) R$ 3 000,00", "b) R$ 2 400,00", "c) R$ 3 600,00", "d) R$ 4 200,00"],
      answer: 2
    },
    {
      question: "5. Uma loja de roupas está com uma promoção de 25% de desconto em todas as peças. Se uma camisa custa R$ 80,00, qual será o preço da camisa com o desconto?",
      options: ["a) R$ 60,00", "b) R$ 80,00", "c) R$ 100,00 ", "d) R$ 120,00"],
      answer: 0
    },
    {
      question: "6. A cidade de Arvoredo tem dois marcos históricos importantes: a Praça Central, localizada no ponto A(3,4), e a Torre do Relógio, situada no ponto B(7,1) no mapa da cidade, representado em um plano cartesiano. O departamento de turismo da cidade quer colocar placas informativas que indiquem a distância exata entre esses dois marcos. A distância, em unidades de mapa, que será informada é de",
      options: ["a) 3 unidades.", "b) 4 unidades.", "c) 5 unidades.", "d) 6 unidades."],
      answer: 2
    },
    {
      question: "7. Qual a distância entre dois pontos que possuem as coordenadas P (–4,4) e Q (3,4)?",
      options: ["a) 4", "b) 5", "c) 6", "d) 7"],
      answer: 3
    },
    {
      question: "8. O número de faces de um poliedro convexo que possui 34 arestas é igual ao número de vértices. Quantas faces possui esse poliedro?",
      options: ["a) 18", "b) 20", "c) 36", "d) 34"],
      answer: 0
    },
    {
      question: "9.(Fuvest) O número de faces triangulares de uma pirâmide é 11. Pode-se, então, afirmar que essa pirâmide possui:",
      options: ["A) 33 vértices e 22 arestas.", "B) 12 vértices e 11 arestas.", "C) 12 vértices e 22 arestas.", "D) 11 vértices e 22 arestas."],
      answer: 2
    },
    {
      question:"1. Se  é um número real tal que -2 < x < 3, qual das seguintes afirmações é verdadeira?",
      options:["a) x pode ser igual a 3.","b) x pode ser igual a -2 ","c) x pode ser igual a 4.","d) x pode ser igual a 0 "],
      answer: 0
    },
    {
      question:"1. Maria ganha um salário de R$ 3 000,00 por mês. Ela recebeu um aumento de 20%. Qual será o novo salário de Maria?",
      options:["a) R$ 3 000,00","b) R$ 2 400,00","c) R$ 3 600,00","d) R$ 4 200,00","e) R$ 4 500,00"],
      answer: 0
    },
    {
      question:"2. Uma loja de roupas está com uma promoção de 25% de desconto em todas as peças. Se uma camisa custa R$ 80,00, qual será o preço da camisa com o desconto?",
      options:["a) R$ 60,00","b) R$ 80,00","c) R$ 100,00","d) R$ 120,00","e) R$ 125,00"],
      answer: 0
    },
  ],
  portugues9ano: [
  {
    context: `Leia o trecho abaixo, retirado de um artigo de opinião, e responda ao que se pede.
A dificuldade de estabelecer e manter relacionamentos intergeracionais
Neste último fim de semana, li no UOL algo que me interessou: “Veto de crianças em
casamento é moda, mas pode pegar mal para noivos”. Ao ler a reportagem, fiquei sabendo
que muitos noivos não querem a presença de crianças na cerimônia de seu casamento e
que deixam isso muito claro no convite.
[...]
Ao ler a reportagem citada, não fiquei surpresa. Faz tempo que temos tido dificuldade
de estabelecer e manter relacionamentos intergeracionais e que temos retirado de
situações públicas as crianças e os velhos, principalmente. Temos, portanto, um bom
convite à reflexão sobre o estilo de vida que temos adotado.
[...]
As famílias enfrentam dificuldades de convivência devido, em parte, a essa nossa
dificuldade de relacionamento intergeracional. Muitos pais não conseguem ensinar aos
filhos de idades diferentes a convivência respeitosa e amigável entre eles.
Empresas também enfrentam o desafio de formar equipes de trabalho com a presença
de colegas com idades distantes: os mais velhos não compreendem os mais jovens e os
criticam, e estes não sabem muito bem como integrar-se com os mais experientes e mais
velhos do que eles em uma mesma tarefa.
Fica bem mais difícil viver dessa maneira, segregados em grupos etários. Por isso,
podemos e precisamos mudar algumas de nossas concepções sobre a vida. Primeiramente,
é preciso lembrar: todos fomos crianças, e todos seremos velhos.
[...]
SAYÃO, Rosely. A dificuldade de estabelecer e manter relacionamentos intergeracionais. Folha de S.Paulo,
9 maio 2017. Disponível em: <https://www1.folha.uol.com.br/colunas/roselysayao/2017/05/1882297-a-
dificuldade-de-estabelecer-e-manter-relacionamentos-intergeracionais.shtml>. Acesso em: 30 set. 2019.`,
    question: "De acordo com a leitura do artigo, é possível concluir que a tese defendida pela articulista é a de que é preciso:",
    options: [
      "formar equipes de trabalho com a presença de pessoas mais jovens e mais experientes.",
      "refletir sobre as dificuldades de convivência familiar.",
      "refletir sobre os relacionamentos intergeracionais em nossa sociedade.",
      "reconhecer as dificuldades dos relacionamentos intergeracionais."
    ],
    answer: 2
  },
  {
    context: `Leia o trecho da reportagem abaixo para responder à questão.
Cresce a leitura entre crianças, mas 48% dos brasileiros não leem,
aponta a Retratos da Leitura
A pesquisa Retratos da Leitura revela, em sua 5a
edição, que o número de brasileiros
que se dizem leitores caiu.
[...]
São muitos dados ruins – e o principal é que diminuiu de 56% para 52% o número
de leitores no Brasil. A pesquisa entende o leitor como alguém que leu, inteiro ou em
partes, pelo menos um livro nos três meses anteriores ao levantamento. Quem não leu deu
os seguintes motivos, entre outros menos significativos: falta de tempo (34%), não gosta
(28%), não tem paciência (14%), prefere outras atividades (8%), tem dificuldade para ler (6%).
Caiu o número de leitores no geral, mas cresceu o de crianças leitoras entre os 5 e 10 anos
– a única faixa etária que teve um desempenho melhor em 2019 do que em 2015 – a Retratos
da Leitura é feita a cada quatro anos desde 2007. Entre elas, 48% disseram que leem por gosto,
porcentagem que vai diminuindo gradativamente e aponta para um dado preocupante. Nas
duas pesquisas anteriores, de 2011 e 2015, houve uma manutenção no porcentual de leitores
dos 11 aos 17 anos. Agora, vemos uma queda a partir dos 11 anos, segundo explica Zoara Failla,
coordenadora da pesquisa. Ela, porém, é otimista e acredita que o aumento da leitura entre as
crianças menores pode ter impacto positivo na faixa seguinte na próxima pesquisa. Isso se
não perdermos esses leitores quando eles chegarem ao Fundamental 2.
[...]
RODRIGUES, Maria Fernanda. Cresce a leitura entre crianças, mas 48% dos brasileiros não leem, aponta
a Retratos da Leitura. O Estado de S. Paulo, 11 set. 2020. Disponível em: <https://cultura.estadao.com.br/
noticias/literatura,cresce-a-leitura-entre-criancas-mas-48-dos-brasileiros-nao-leem-aponta-a-retratos-
da-leitura,70003432764>. Acesso em: 11 set. 2020.`,
    question: "A reportagem acima foi feita baseada nos resultados da pesquisa Retratos da Leitura, acerca dos hábitos de leitura da população brasileira. A respeito das opiniões da jornalista e da coordenadora da pesquisa, presentes no trecho, assinale a alternativa correta.",
    options: [
      "Tanto a jornalista quanto a coordenadora apresentam um posicionamento positivo em relação aos resultados da pesquisa.",
      "A jornalista apresenta um posicionamento mais pessimista em relação aos dados, enquanto a coordenadora da pesquisa é um pouco mais otimista.",
      "A jornalista apresenta um posicionamento mais otimista, enquanto a coordenadora da pesquisa apresenta um otimismo parcial.",
      "A jornalista não expressa sua opinião na reportagem."
    ],
    answer: 1
  },
  {
    context: `Leia o texto e responda à questão.
“Reabertura segura das escolas deve ser prioridade”, alertam Unicef,
Unesco e Opas/OMS
Organizações alertam para impactos do longo período de fechamento das escolas na vida
de crianças e adolescentes, e pedem que sejam priorizados investimentos urgentes para
reabri-las com segurança, de acordo com a situação da pandemia em cada localidade.
Priorizar a reabertura segura das escolas e garantir o direito de crianças e adolescentes
à educação são ações essenciais. Essa reabertura deve ocorrer com segurança, preservando
a saúde de crianças, adolescentes, profissionais da educação e das famílias de todos. Para
tanto, é fundamental avaliar a situação da pandemia em cada estado e em cada município,
assegurando investimentos financeiros para que a retomada aconteça de forma segura.
É o que defendem o Fundo das Nações Unidas para a Infância (Unicef), a Organização
das Nações Unidas para a Educação, a Ciência e a Cultura (Unesco) e a Organização Pan-
Americana da Saúde/Organização Mundial da Saúde (Opas/OMS).
“O fechamento das escolas tem impactos profundos na vida de crianças e adolescentes.
Com o início da pandemia no Brasil, em março, estima-se que 44 milhões de estudantes
ficaram longe das salas de aula. Tendo em vista as diferentes realidades brasileiras, as opções
de atividades para a continuidade das aprendizagens em casa não estão se dando de forma
igual para todos. Manter as escolas fechadas por muito tempo pode agravar ainda mais as
desigualdades de aprendizagem no país, impactando em especial meninas e meninos em
situação de vulnerabilidade”, explica Florence Bauer, representante do Unicef no Brasil.
“Preocupa, também, o tema da saúde mental. O tempo prolongado de isolamento, longe
da escola e dos amigos, tem impactos profundos na vida de crianças e adolescentes. A isso se
unem o problema da má nutrição, uma vez que muitas crianças se alimentam prioritariamente
na escola, e a proteção contra a violência”, afirma. Grande parte da violência contra meninas e
meninos acontece dentro de casa, e o isolamento pode colocá--los em uma situação de risco
ainda maior. Além disso, com os adultos retornando a seus postos de trabalho, em especial nas
comunidades mais vulneráveis, as crianças correm o risco de ficar sozinhas ou aos cuidados
de irmãos e vizinhos e, com isso, mais expostas à negligência e ao trabalho infantil.
[...]
“REABERTURA segura das escolas deve ser prioridade”, alertam Unicef, Unesco e Opas/OMS. Unicef, 18
set. 2020. Disponível em: <https://www.unicef.org/brazil/comunicados-de-imprensa/reabertura-segura-
das-escolas-deve-ser-prioridade-alertam-unicef-unesco-e-opas-oms>. Acesso em: 8 nov. 2020.`,
    question: "Conforme apresentado no texto, uma das ideias que ajudam a comprovar o impacto do fechamento das escolas na vida das crianças é:",
    options: [
      "ao ficar sozinha em casa, a criança fica exposta à negligência e ao trabalho infantil.",
      "a avaliação da situação de pandemia em cada estado e em cada município.",
      "a necessidade de investimentos urgentes para reabrir as escolas.",
      "a distância das crianças da escola por tempo prolongado."
    ],
    answer: 0
  },
  {
    context: `Leia a reportagem a seguir. Depois, responda à questão.
Incêndios no Pantanal: por que o fogo ainda ameaça
o ecossistema mesmo após a chegada das chuvas
[...]
“Os atuais focos de calor são situações naturais no Pantanal, por causa das condições
climáticas adversas, com poucas chuvas em alguns pontos e muito calor. Não é um
absurdo que ainda haja incêndios”, diz o tenente-coronel Dércio Santos, diretor-adjunto
operacional do Corpo de Bombeiros de Mato Grosso.
Mas Santos pondera que “é importante aguardar uma confirmação científica legal,
após uma análise aprofundada” para confirmar se esses incêndios foram causados por
raios ou pelo fogo que reacendeu.
Levantamentos na região apontaram que os incêndios no Pantanal, entre julho e
outubro, foram causados pelo homem. Não havia registro de raios que poderiam justificar
um fogo natural no bioma, porque não houve chuva entre junho e setembro.
Pesquisadores dizem que o fogo se propagou rapidamente principalmente por causa
da seca extrema na região neste ano — a pior em quase cinco décadas — e pela demora do
poder público em intervir para controlar os incêndios.
[...]
LEMOS, Vinícius. Incêndios no Pantanal: por que o fogo ainda ameaça o ecossistema mesmo após a
chegada das chuvas. BBC News Brasil, 7 nov. 2020. Disponível em: <https://www.bbc.com/portuguese/
internacional-54848995>. Acesso em: 10 nov. 2020.`,
    question: "A respeito das opiniões manifestadas na reportagem, assinale a alternativa correta.",
    options: [
      "Os pesquisadores e o diretor do Corpo de Bombeiros apresentam o mesmo posicionamento.",
      "Os pesquisadores e o diretor do Corpo de Bombeiros concordam parcialmente em alguns pontos.",
      "Os pesquisadores e o diretor do Corpo de Bombeiros discordam totalmente das causas dos incêndios.",
      "Os pesquisadores e o diretor do Corpo de Bombeiros não estão opinando sobre o mesmo assunto."
    ],
    answer: 1
  },
  {
    context: `Leia o artigo a seguir. Depois, responda à questão.
A escola pública dos nossos sonhos
Torcemos pela construção de uma estrada que não desejamos utilizar
Todos nós ficaríamos muito felizes se viéssemos a saber, numa espécie de revelação
miraculosa, que a educação pública brasileira vai progredir muito nos próximos cinco, dez,
50 anos. O ideal da escola pública de qualidade é uma aspiração amplamente compartilhada
pelos brasileiros. Sabemos que o desenvolvimento social do País passa pela melhoria do ensino
público, no qual 82% das crianças e dos adolescentes brasileiros cursam a educação básica.
[...]
Podem-se apontar vários obstáculos para uma escola pública de qualidade. Todos são
muito reais: desprestígio da carreira docente, gestão escolar deficiente, desarticulação do poder
público, salário baixo dos professores, infraestrutura precária, formação pedagógica insuficiente
e tantos outros pontos. Mas qual será o grande entrave para uma boa escola pública?
Ainda que possa não ser a principal causa – é uma disputa difícil –, há um ponto
especialmente relevante, que facilita a ocorrência de todos os obstáculos mencionados. A má
qualidade da escola pública não faz apenas que se tenha uma avaliação ruim dela. Pensamos,
vemos e sentimos a escola pública como algo para os outros, para os menos favorecidos.
[...]
Esse enquadramento tem, no entanto, sérias consequências sobre a escola pública.
Sonhamos e torcemos pela construção de uma estrada que não desejamos nunca utilizar.
Sim, o Estado deve construir e aperfeiçoar essa estrada, mas o que se quer é usar a estrada
do lado, mais limpa e mais segura, que permite maiores velocidades e melhores destinos.
[...]
Se a escola pública fosse vista de outra forma – para os próprios filhos e netos –,
ativar-se-ia na sociedade uma imensa capacidade de trabalho, de interação e de
inovação. Se víssemos que o futuro dos nossos filhos depende da qualidade da escola
pública, colocaríamos muito mais empenho na sua transformação. E aqui não se fala de
uma utopia.
[...]
Sim, há avanços, alguns muito relevantes. Há experiências de sucesso em vários
Estados e municípios. Há muita gente competente e idealista dedicando-se a fazer uma
escola pública de excelência. E esses esforços não são ineficazes.
[...]
É necessário romper o círculo vicioso, também com uma mudança de percepção
sobre a escola pública. Se continuar sendo vista como uma opção educativa para os
outros, para os menos favorecidos, a escola pública continuará sendo exatamente isso. Ao
contrário do que às vezes se pensa, nossos sonhos são imensamente poderosos.
CAVALCANTI, Nicolau da Rocha. A escola pública dos nossos sonhos. O Estado de S. Paulo, 8 nov. 2020.
Disponível em: <https://opiniao.estadao.com.br/noticias/espaco-aberto,a-escola-publica-dos-nossos-
sonhos,70003429017>. Acesso em: 10 nov. 2020.`,
    question: "Com base na leitura do artigo de opinião, é possível concluir que a tese defendida pelo articulista é a de que é necessário:",
    options: [
      "construir uma escola pública que não desejamos utilizar nunca.",
      "construir uma escola pública que seja destinada aos menos favorecidos.",
      "construir uma escola pública que seja destinada a todos, não apenas aos menos favorecidos.",
      "observar os obstáculos existentes para a construção de uma escola pública de qualidade."
    ],
    answer: 2
  },
  {
    context: `O trecho da reportagem a seguir apresenta o tema que será abordado no decorrer do texto.
Leia-o e, depois, responda à questão.
Impedidas: machismo e violência no futebol
Mansplaining. A expressão remete a um comportamento tipicamente machista.
Numa interpretação livre, retrata a situação em que um homem quer ensinar a uma
mulher, de forma extremamente didática, algo que ela já sabe. Como se ela não pudesse
entender sozinha porque, para ele, ela não teria capacidade intelectual para compreender
o assunto. Nega-se a vez, ignora-se a voz. Um comportamento intrínseco ao futebol, um
dos redutos mais machistas da sociedade brasileira. Em “Impedidas: machismo e violência
no futebol”, a repórter Camila Alves conta histórias de mulheres jogadoras, técnicas,
árbitras e diretoras, para mostrar que as barreiras do preconceito seguem intactas, apesar
da luta que elas travam para ocupar o espaço que têm direito. Do assédio sexual ao grito
de liberdade, é preciso entender que o jogo vai muito além dos 90 minutos, muito além
do campo. É marcado pelo sofrimento de quem tenta vencer na vida com as chuteiras nos
pés no Brasil, o país do futebol. Não para as mulheres.
ALVES, Camila. Impedidas: machismo e violência no futebol. Diário de Pernambuco, 20 jan. 2018.
Disponível em: <https://www.diariodepernambuco.com.br/noticia/vidaurbana/2018/01/impedidas-
machismo-e-violencia-no-futebol.html>. Acesso em: 8 nov. 2020.`,
    question: "Com base na leitura do excerto, assinale a alternativa que melhor apresenta a temática da reportagem.",
    options: [
      "A reportagem aborda os problemas do futebol brasileiro em geral.",
      "A reportagem fala sobre a vida das mulheres brasileiras.",
      "A reportagem aborda o preconceito vivido pelas mulheres no futebol brasileiro.",
      "A reportagem discorre sobre mansplaining nas várias áreas de atuação social da vida da mulher."
    ],
    answer: 2
  },
  {
    context: `Leia o trecho abaixo retirado da crônica “Anúncio de João Alves”, de Carlos Drummond de Andrade:
“Não disseste que todos os seus cascos estavam ferrados; preferiste dizê-lo ‘de todos os seus membros locomotores’. Nem esqueceste esse pequeno quisto na orelha e essa divisão da crina em duas seções, que teu zelo naturalista e histórico atribuiu com segurança a um jumento.”`,
    question: "Com base nesse trecho, analise a alternativa correta:",
    options: [
      "O autor usa uma linguagem simples e coloquial para se aproximar do leitor.",
      "O autor apresenta uma descrição precisa e detalhada, demonstrando cuidado com a linguagem.",
      "O autor critica a linguagem do anúncio por ser apressada e mal escrita.",
      "O trecho sugere que o animal descrito estava machucado, mas isso não foi relevante para o autor."
    ],
    answer: 1
  },
  {
    context: `Maria sempre gostou de observar o céu. Nas noites claras, ela ficava horas admirando as estrelas e imaginando histórias sobre elas. Para ela, cada estrela era um pequeno segredo esperando para ser descoberto. Essa paixão fez com que ela aprendesse muito sobre astronmia, apesar de nunca ter tido aulas formais.`,
    question: "No texto, a palavra “paixão” tem o sentido de:",
    options: [
      "algo que causa medo.",
      "um interesse ou amor intenso por algo.",
      "uma obrigação ou dever.",
      "uma brincadeira ou passatempo."
    ],
    answer: 1
  },
  {
    context: `O comércio local está passando por mudanças significativas. Com o avanço da tecnologia, muitas lojas tradicionais passaram a oferecer produtos pela internet, ampliando o alcance dos seus clientes. Essa transformação trouxe desafios, como a necessidade de aprender nova
s ferramentas digitais, mas também trouxe oportunidades para crescer.`,
    question: "Qual é a ideia principal do texto?",
    options: [
      "O comércio local está em crise e deve fechar.",
      "O comércio local enfrenta mudanças devido à tecnologia, que traz desafios e oportunidades.",
      "As lojas tradicionais não precisam se adaptar à internet.",
      "A tecnologia só traz dificuldades para o comércio."
    ],
    answer: 1
  },
  {
    context: `João é conhecido por sua generosidade. Sempre que pode, ajuda os vizinhos e participa de ações comunitárias. Para ele, pequenos gestos fazem grande diferença na vida das pessoas. Essa atitude o tornou querido por todos no bairro.`,
    question: "No texto, a palavra “generosidade” significa:",
    options: [
      "a capacidade de doar e ajudar os outros.",
      "a vontade de ser o melhor em tudo.",
      "a habilidade para fazer negócios.",
      "a necessidade de receber algo em troca."
    ],
    answer: 0
  },

],
  matematica9ano:  [
  {
    question: "Observe o número apresentado no quadro abaixo: 4/16​. A representação percentual desse número é:",
    options: ["400%", "25%", "4,16%", "0,25%"],
    answer: 2
  },
  {
    question: "Lorena elaborou uma atividade avaliativa com 20 questões. Algumas valem 4 pontos e outras, 8 pontos. A pontuação máxima é 100 pontos. Quantas questões valem 4 pontos?",
    options: ["10", "12", "15", "20"],
    answer: 1
  },
  {
    question: "Observe a sequência numérica: 7, 11, 15, 19, 23, ... Qual é a expressão algébrica que representa essa sequência em função de n?",
    options: ["3n + 4", "4n + 3", "4n", "7n"],
    answer: 1
  },
  {
    question: "Ítalo comeu 20 gramas de biscoito. Sabendo que 5 gramas equivalem a 160 kcal, qual o valor energético consumido?",
    options: ["640 quilocalorias", "480 quilocalorias", "175 quilocalorias", "160 quilocalorias"],
    answer: 0
  },
  {
    question: "Um professor deu 28 aulas de canto e um total de 50 aulas na semana. Cada aluno de violão faz 2 aulas por semana. Quantos alunos fizeram aulas de violão?",
    options: ["11", "20", "22", "39"],
    answer: 0
  },
  {
    question: "As idades dos 9 novos funcionários são: 31, 21, 31, 21, 26, 30, 31, 31, 30. Qual é a mediana dessas idades?",
    options: ["26", "28", "30", "31"],
    answer: 3
  },
  {
    question: "A nota de Diego foi 3,4. Denise tirou 2,5 vezes a nota dele. Qual foi a nota de Denise?",
    options: ["2,5", "5,9", "8,3", "8,5"],
    answer: 2
  },
  {
    question: "Rafaela tinha um plano de 400 Mbps. O novo plano tem 60% a mais de velocidade. Qual é a nova velocidade?",
    options: ["240 Mbps", "460 Mbps", "560 Mbps", "640 Mbps"],
    answer: 2
  },
  {
    question: "Três caixas têm juntas 72 peças. Qual expressão representa a quantidade x de peças em cada caixa? E quantas há em 5 caixas?",
    options: ["x = 72 + 3; 240 peças", "x = 72 / 3; 120 peças", "x = 72 / 3; 5x = 120 peças", "x = 72 × 3; 5x = 360 peças"],
    answer: 2
  },
  {
    question: "Um triângulo tem lados com 10 cm, 6 cm e 8 cm. Esse triângulo é:",
    options: ["Equilátero", "Isósceles", "Escaleno", "Retângulo"],
    answer: 2
  }
    // ...mais questões
  ],
  matematica3: [
  {
    question: "Marília tinha um salário de R$ 1.800,00 e recebeu um aumento de 10%. Quanto ela passou a ganhar?",
    options: ["R$ 1.620,00", "R$ 1.810,00", "R$ 1.980,00", "R$ 2.160,00", "R$ 2.312,00"],
    answer: 2
  },
  {
    question: "Misael comprou uma assadeira por R$ 26,00 e recebeu 15% de desconto. Quanto ele pagou?",
    options: ["R$ 11,00", "R$ 22,10", "R$ 23,56", "R$ 24,75", "R$ 25,85"],
    answer: 3
  },
  {
    question: "Se x é um número real tal que -2 < x < 3, qual das afirmações é verdadeira?",
    options: ["x pode ser igual a 3", "x pode ser igual a -2", "x pode ser igual a 4", "x pode ser igual a 0"],
    answer: 3
  },
  {
    question: "Se 2 está localizado entre 1 e 2 na reta numérica, qual afirmação é verdadeira?",
    options: ["2 é um número inteiro", "2 é um número racional", "2 é aproximadamente 1,4", "2 é maior que 2"],
    answer: 1
  },
  {
    question: "Qual é a coordenada x do ponto A no plano cartesiano sabendo que ele está localizado no quadrante II?",
    options: ["Positiva", "Negativa", "Zero", "Não pode ser determinada"],
    answer: 1
  },
  {
    question: "Ana está em um parque com brinquedos nos seguintes pontos: Carrossel C(2,3), Roda-gigante R(−4,5), Montanha-russa M(−6,−2). Em que quadrante está cada atração?",
    options: [
      "Carrossel no 1º, roda-gigante no 2º, montanha-russa no 4º",
      "Carrossel no 2º, roda-gigante no 1º, montanha-russa no 3º",
      "Carrossel no 1º, roda-gigante no 2º, montanha-russa no 3º",
      "Carrossel no 4º, roda-gigante no 3º, montanha-russa no 2º"
    ],
    answer: 2
  },
  {
    question: "Maria ganha R$ 3.000,00 e recebeu um aumento de 20%. Qual será seu novo salário?",
    options: ["R$ 3.000,00", "R$ 2.400,00", "R$ 3.600,00", "R$ 4.200,00", "R$ 4.500,00"],
    answer: 2
  },
  {
    question: "Uma loja dá 25% de desconto em todas as peças. Se uma camisa custa R$ 80,00, qual o preço com desconto?",
    options: ["R$ 60,00", "R$ 80,00", "R$ 100,00", "R$ 120,00", "R$ 125,00"],
    answer: 0
  },
  {
    question: "O número de faces de um poliedro convexo com 34 arestas é igual ao número de vértices. Quantas faces ele possui?",
    options: ["18", "20", "36", "34", "19"],
    answer: 4
  },
  {
    question: "(Fuvest) Uma pirâmide tem 11 faces triangulares. Pode-se afirmar que ela possui:",
    options: [
      "33 vértices e 22 arestas",
      "12 vértices e 11 arestas",
      "22 vértices e 11 arestas",
      "11 vértices e 22 arestas",
      "12 vértices e 22 arestas"
    ],
    answer: 4
  }
  ]
};

// Quando clicar em "Iniciar"
intro.addEventListener('submit', function (e) {
  e.preventDefault();

  const serie = document.getElementById('serie').value;
  const disciplina = document.getElementById('disciplina').value;
  const categoria = disciplina + serie; // Ex: portugues3serie

  if (questionsSets[categoria]) {
    currentQuestionsSet = questionsSets[categoria];
    startQuiz();
  } else {
    alert('Perguntas para essa categoria não foram encontradas.');
  }
});

function startQuiz() {
  intro.style.display = 'none';
  result.style.display = 'none';
  quiz.style.display = 'block';
  currentQuestionIndex = 0;
  score = 0;
  showQuestion();
}

function showQuestion() {
  const q = currentQuestionsSet[currentQuestionIndex];
  questionText.textContent = q.question;
  answersDiv.innerHTML = '';

  q.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.textContent = option;
    button.classList.add('answer-btn');
    button.addEventListener('click', () => selectOption(index));
    answersDiv.appendChild(button);
  });

  nextButton.style.display = 'none';
}

function selectOption(index) {
  const q = currentQuestionsSet[currentQuestionIndex];
  const buttons = answersDiv.querySelectorAll('button');

  if (index === q.answer) {
    buttons[index].style.backgroundColor = '#4CAF50';
    score++;
  } else {
    buttons[index].style.backgroundColor = '#f44336';
    buttons[q.answer].style.backgroundColor = '#4CAF50';
  }

  buttons.forEach(btn => btn.disabled = true);
  nextButton.style.display = 'block';
}

nextButton.addEventListener('click', () => {
  currentQuestionIndex++;
  if (currentQuestionIndex >= currentQuestionsSet.length) {
    showResult();
  } else {
    showQuestion();
  }
});

function showResult() {
  quiz.style.display = 'none';
  result.style.display = 'block';
  result.innerHTML = `<h2>Você acertou ${score} de ${currentQuestionsSet.length} perguntas!</h2>
                      <button onclick="location.reload()">Reiniciar</button>`;
}
