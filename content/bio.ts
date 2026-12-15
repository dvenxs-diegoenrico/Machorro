import type { Locale } from "@/lib/i18n/config";

/** The long biography, in Dani's words. The Spanish is his original; the English is a translation. */
export type Bio = {
  title: string;
  lead: string[];
  sections: { heading: string; paragraphs: string[]; quote?: string }[];
  closing: string;
  chapters: string;
};

const es: Bio = {
  title: "Músico, antes que nada.",
  chapters: "capítulos",
  closing: "Y mientras pueda seguir haciendo eso, estaré haciendo exactamente lo que quiero hacer con mi vida.",
  lead: [
    "Soy Daniel Machorro, aunque muchos me conocen como Chorro. Nací en Tuxtla Gutiérrez, Chiapas, México. Soy guitarrista, productor musical, ingeniero de sonido, compositor y director musical. Aunque, antes que cualquiera de esas cosas, me considero un músico y un eterno estudiante de la música.",
    "La guitarra fue mi primer gran amor. Es el instrumento con el que aprendí a expresarme musicalmente y el que, hasta el día de hoy, sigue siendo una extensión de mi personalidad. Sin embargo, nunca me conformé con entender únicamente lo que sucedía en las seis cuerdas. Siempre quise saber qué estaba haciendo el bajista, por qué sonaba así la batería, de dónde venían esos sintetizadores y qué había detrás de los sonidos que escuchaba en mis discos favoritos.",
    "Con el tiempo entendí que mi curiosidad iba mucho más allá de tocar un instrumento.",
  ],
  sections: [
    {
      heading: "De Chiapas a Boston",
      quote: "Saber escuchar, tener criterio y entender cuándo no tocar puede ser igual de importante que saber tocar.",
      paragraphs: [
        "Mi amor por la música me llevó a estudiar en Berklee College of Music, en Boston, Massachusetts, donde me gradué en mayo de 2025 de dos carreras: Jazz Guitar Performance y Music Production & Engineering.",
        "Estudiar ambas disciplinas fue una de las decisiones más importantes de mi vida. Por un lado, tuve la oportunidad de profundizar en la improvisación, la armonía, la composición y el lenguaje del jazz. Por el otro, pude entender la música desde una perspectiva completamente distinta, estudiando los procesos de grabación, producción, mezcla y la ciencia detrás del sonido.",
        "Pero probablemente lo más valioso de esos años fue la gente. Estar rodeado de músicos de todas partes del mundo, con culturas, influencias y maneras de pensar completamente diferentes, cambió para siempre mi forma de escuchar y hacer música.",
        "Aprendí que tener conocimiento técnico es importante, pero también que saber escuchar, tener criterio y entender cuándo no tocar puede ser igual de importante que saber tocar.",
      ],
    },
    {
      heading: "Mi vida entre el estudio y el escenario",
      quote: "Tanto frente a miles de personas como en un estudio a las tres de la mañana.",
      paragraphs: [
        "He tenido la fortuna de construir una carrera que me permite moverme constantemente entre diferentes disciplinas musicales.",
        "Hasta ahora, he participado en más de 60 créditos discográficos, trabajando con artistas de distintas partes del mundo como guitarrista, tecladista, bajista, compositor, arreglista, productor e ingeniero de sonido.",
        "He colaborado con artistas como TEO, MonchoBerry, Mattias Herreman, Nicole Zignago, Fabián Zignago, Better Strangers, Anna Sofia, SOLO LO y otros proyectos que, de una u otra manera, han contribuido a mi crecimiento como músico.",
        "Mi trabajo me ha llevado a escenarios como Lollapalooza en Chicago, el Kaseya Center en Miami, festivales, programas de televisión y conciertos en distintos países. También me ha permitido trabajar en estudios de grabación y desarrollar proyectos musicales en México, Estados Unidos, Perú, Colombia y Costa Rica.",
        "Una parte de mi trabajo que disfruto muchísimo es la dirección musical. Me encanta el proceso de tomar una producción de estudio, desarmarla, entenderla y encontrar la manera de llevarla al escenario. Trabajar en los arreglos, las transiciones, los sonidos, la dinámica de una banda y todos esos pequeños detalles que hacen que un concierto tenga identidad propia.",
        "Disfruto tanto estar frente a miles de personas tocando la guitarra como estar encerrado en un estudio a las tres de la mañana tratando de encontrar el sonido correcto para una canción.",
        "Son experiencias completamente distintas, pero ambas me recuerdan por qué decidí dedicar mi vida a esto.",
      ],
    },
    {
      heading: "Lo que escucho y lo que me inspira",
      paragraphs: [
        "Tengo un amor enorme por el rock latinoamericano. Gustavo Cerati, Charly García, Luis Alberto Spinetta y Fito Páez son artistas que han influido profundamente en mi manera de entender la música, no solamente por sus composiciones, sino por la identidad y la libertad creativa que encuentro en sus obras.",
        "Por otro lado, mi formación en el jazz me ha permitido desarrollar una relación muy especial con la improvisación, la armonía y la interacción entre músicos. Artistas como Wes Montgomery, Yussef Dayes y Tom Misch también forman parte de ese universo musical que constantemente alimenta mi curiosidad.",
        "Escucho de todo. Me interesa tanto una producción llena de sintetizadores y experimentación sonora como una grabación sencilla de una guitarra y una voz.",
        "Nunca me ha gustado demasiado la idea de encasillar la música. Creo que muchas de las cosas más interesantes suceden precisamente cuando distintos géneros, generaciones, culturas y maneras de pensar se encuentran.",
      ],
    },
    {
      heading: "Elvis Cave",
      quote: "Cada canción tiene su propio universo y parte de mi trabajo consiste en descubrirlo.",
      paragraphs: [
        "Siempre he sido bastante clavado con el audio. Los instrumentos, los amplificadores, los sintetizadores, los micrófonos, las consolas y el equipo analógico son cosas con las que podría pasar horas experimentando.",
        "De esa obsesión nace Elvis Cave, mi estudio de grabación y espacio creativo. Un lugar que he ido construyendo poco a poco, reuniendo instrumentos y herramientas que admiro, con la intención de tener un espacio donde las ideas puedan desarrollarse con libertad.",
        "Para mí, un estudio es mucho más que un cuarto lleno de equipo. Es un lugar donde puedes equivocarte, experimentar, aprender y descubrir cosas que probablemente nunca hubieras encontrado siguiendo un proceso convencional.",
        "Me encanta trabajar con instrumentos reales, grabar amplificadores, experimentar con distintas técnicas de microfoneo y combinar las posibilidades del mundo analógico con las herramientas digitales que tenemos hoy.",
        "No creo que exista una manera correcta de producir un disco. Cada canción tiene su propio universo y parte de mi trabajo consiste en descubrirlo.",
      ],
    },
    {
      heading: "La música como punto de encuentro",
      quote: "La música tiene la capacidad de conectar a personas que aparentemente no tienen nada en común.",
      paragraphs: [
        "Si algo agradezco de mi profesión es la cantidad de personas que me ha permitido conocer.",
        "He tenido la oportunidad de viajar, trabajar en distintos países, conocer otras culturas y construir amistades que probablemente nunca hubieran existido de no ser por la música.",
        "Tengo un cariño muy especial por Latinoamérica y por la enorme riqueza musical que tenemos. Particularmente, Perú se ha convertido en un lugar muy importante para mí, tanto por los proyectos musicales que he desarrollado allá como por las amistades, la cultura y, por supuesto, la comida.",
        "Me siento muy orgulloso de ser mexicano y de venir de Chiapas. Poder llevar un pedacito de donde vengo a otros lugares del mundo es algo que significa mucho para mí.",
        "Creo que una de las cosas más bonitas de la música es que tiene la capacidad de conectar a personas que aparentemente no tienen nada en común.",
      ],
    },
    {
      heading: "Lo que quiero hacer con la música",
      paragraphs: [
        "Vivimos en una época en la que parece que muchas decisiones artísticas están condicionadas por los números, los algoritmos, las tendencias y la necesidad constante de generar contenido.",
        "Personalmente, me interesa construir algo que vaya más allá de eso.",
        "Admiro profundamente a los artistas que han logrado desarrollar un lenguaje propio, que se han atrevido a experimentar y que han construido una identidad musical capaz de trascender generaciones.",
        "Quiero hacer música que tenga personalidad. Música que pueda escuchar dentro de veinte años y seguir sintiéndome orgulloso de haber formado parte de ella.",
        "Como productor, me interesa ayudar a los artistas a encontrar su propia voz, no imponerles la mía. Como guitarrista, me interesa seguir desarrollando mi lenguaje. Como ingeniero, quiero seguir explorando las posibilidades del sonido. Y como artista, quiero tener la libertad de crear sin sentir la obligación de pertenecer a una categoría.",
        "No pretendo tener todas las respuestas. De hecho, mientras más aprendo sobre música, más consciente soy de todo lo que me falta por aprender.",
        "Todavía tengo muchísimos discos por escuchar, canciones por escribir, instrumentos por descubrir, escenarios por pisar y personas con quienes compartir música.",
      ],
    },
  ],
};

const en: Bio = {
  title: "A musician, first of all.",
  chapters: "chapters",
  closing: "And as long as I can keep doing that, I’ll be doing exactly what I want to do with my life.",
  lead: [
    "I’m Daniel Machorro, though a lot of people know me as Chorro. I was born in Tuxtla Gutiérrez, Chiapas, Mexico. I’m a guitarist, music producer, sound engineer, composer and musical director. But before any of that, I think of myself as a musician and a lifelong student of music.",
    "The guitar was my first great love. It’s the instrument I learned to express myself with, and to this day it’s still an extension of who I am. Still, I was never satisfied understanding only what happened on six strings. I always wanted to know what the bass player was doing, why the drums sounded the way they did, where those synths came from and what was behind the sounds on my favourite records.",
    "Over time I understood that my curiosity went far beyond playing one instrument.",
  ],
  sections: [
    {
      heading: "From Chiapas to Boston",
      quote: "Knowing how to listen, having taste and understanding when not to play can matter just as much as knowing how to play.",
      paragraphs: [
        "My love for music took me to Berklee College of Music in Boston, Massachusetts, where I graduated in May 2025 with two majors: Jazz Guitar Performance and Music Production & Engineering.",
        "Studying both was one of the most important decisions of my life. On one side, I got to go deep into improvisation, harmony, composition and the language of jazz. On the other, I came to understand music from a completely different angle, studying recording, production, mixing and the science behind sound.",
        "But probably the most valuable thing about those years was the people. Being surrounded by musicians from all over the world, with completely different cultures, influences and ways of thinking, changed the way I listen to and make music for good.",
        "I learned that technical knowledge matters, but also that knowing how to listen, having taste and understanding when not to play can matter just as much as knowing how to play.",
      ],
    },
    {
      heading: "Between the studio and the stage",
      quote: "In front of thousands of people, or in a studio at three in the morning.",
      paragraphs: [
        "I’ve been lucky to build a career that lets me move constantly between different musical disciplines.",
        "So far I’ve taken part in more than 60 record credits, working with artists from different parts of the world as a guitarist, keyboardist, bassist, composer, arranger, producer and sound engineer.",
        "I’ve worked with artists like TEO, MonchoBerry, Mattias Herreman, Nicole Zignago, Fabián Zignago, Better Strangers, Anna Sofia, SOLO LO and other projects that, one way or another, have helped me grow as a musician.",
        "My work has taken me to stages like Lollapalooza in Chicago, the Kaseya Center in Miami, festivals, TV shows and concerts in different countries. It has also let me work in recording studios and develop music projects in Mexico, the United States, Peru, Colombia and Costa Rica.",
        "One part of my work I really love is musical direction. I love taking a studio production, pulling it apart, understanding it and finding the way to bring it to the stage: working on the arrangements, the transitions, the sounds, the dynamics of a band and all those small details that give a show its own identity.",
        "I enjoy being in front of thousands of people playing guitar as much as being shut in a studio at three in the morning, looking for the right sound for a song.",
        "They’re completely different experiences, but both remind me why I decided to give my life to this.",
      ],
    },
    {
      heading: "What I listen to, and what inspires me",
      paragraphs: [
        "I have a huge love for Latin American rock. Gustavo Cerati, Charly García, Luis Alberto Spinetta and Fito Páez have deeply shaped the way I understand music, not only through their songs but through the identity and creative freedom I find in their work.",
        "On the other side, my jazz training gave me a very special relationship with improvisation, harmony and the interplay between musicians. Artists like Wes Montgomery, Yussef Dayes and Tom Misch are also part of the musical universe that keeps feeding my curiosity.",
        "I listen to everything. A production full of synths and sonic experiments interests me as much as a simple recording of one guitar and one voice.",
        "I’ve never liked the idea of putting music in boxes. I think many of the most interesting things happen exactly when different genres, generations, cultures and ways of thinking meet.",
      ],
    },
    {
      heading: "Elvis Cave",
      quote: "Every song has its own universe, and part of my job is finding it.",
      paragraphs: [
        "I’ve always been pretty obsessed with audio. Instruments, amps, synths, microphones, consoles and analog gear are things I could spend hours experimenting with.",
        "Elvis Cave, my recording studio and creative space, was born from that obsession. A place I’ve built little by little, gathering instruments and tools I admire, so ideas have room to grow freely.",
        "To me, a studio is much more than a room full of gear. It’s a place where you can get things wrong, experiment, learn and discover things you’d probably never find following a conventional process.",
        "I love working with real instruments, recording amps, trying different miking techniques and combining what the analog world can do with the digital tools we have today.",
        "I don’t think there’s one right way to make a record. Every song has its own universe, and part of my job is finding it.",
      ],
    },
    {
      heading: "Music as a meeting point",
      quote: "Music can connect people who seem to have nothing in common.",
      paragraphs: [
        "If there’s one thing I’m grateful for in my work, it’s how many people it has let me meet.",
        "I’ve had the chance to travel, work in different countries, get to know other cultures and build friendships that probably wouldn’t exist if it weren’t for music.",
        "I have a very special place in my heart for Latin America and its enormous musical wealth. Peru in particular has become very important to me, for the music projects I’ve developed there and for the friendships, the culture and, of course, the food.",
        "I’m very proud to be Mexican and to come from Chiapas. Being able to bring a little piece of where I come from to other places in the world means a lot to me.",
        "I think one of the most beautiful things about music is that it can connect people who seem to have nothing in common.",
      ],
    },
    {
      heading: "What I want to do with music",
      paragraphs: [
        "We live in a time when a lot of artistic decisions seem to be driven by numbers, algorithms, trends and the constant need to make content.",
        "Personally, I’m interested in building something that goes beyond that.",
        "I deeply admire artists who developed a language of their own, who dared to experiment and who built a musical identity that outlives generations.",
        "I want to make music with personality. Music I can listen to twenty years from now and still be proud to have been part of.",
        "As a producer, I want to help artists find their own voice, not impose mine. As a guitarist, I want to keep developing my language. As an engineer, I want to keep exploring what sound can do. And as an artist, I want the freedom to create without feeling I have to belong to a category.",
        "I don’t pretend to have all the answers. In fact, the more I learn about music, the more aware I am of everything I still have to learn.",
        "I still have so many records to hear, songs to write, instruments to discover, stages to play and people to share music with.",
      ],
    },
  ],
};

export const bio: Record<Locale, Bio> = { es, en };
