export interface Question {
  question: string
  a: string
  b: string
  c: string
  d: string
  correct: string
  level: number
}

const menQuestions: Question[] = [
  // Levels 1-5 (Easy)
  {
    question: "¿Qué guerrero oró para que el sol se detuviera?",
    a: "Josué",
    b: "David",
    c: "Sansón",
    d: "Gedeón",
    correct: "a",
    level: 0,
  },
  {
    question: "¿Cuántas veces al día oraba Daniel?",
    a: "Una vez",
    b: "Dos veces",
    c: "Tres veces",
    d: "Cinco veces",
    correct: "c",
    level: 1,
  },
  {
    question: "¿Dónde oró Jesús antes de ser arrestado?",
    a: "En el templo",
    b: "En Getsemaní",
    c: "En Betania",
    d: "En Capernaúm",
    correct: "b",
    level: 2,
  },
  { question: "¿Qué rey oró por sabiduría?", a: "David", b: "Saúl", c: "Salomón", d: "Josías", correct: "c", level: 3 },
  {
    question: "¿Cuántos días ayunó Jesús en el desierto?",
    a: "7 días",
    b: "20 días",
    c: "30 días",
    d: "40 días",
    correct: "d",
    level: 4,
  },

  // Levels 6-10 (Medium)
  {
    question: "¿Quién oró en el foso de los leones?",
    a: "Daniel",
    b: "Jeremías",
    c: "Isaías",
    d: "Ezequiel",
    correct: "a",
    level: 5,
  },
  {
    question: "¿Qué profeta oró y el fuego descendió del cielo?",
    a: "Eliseo",
    b: "Elías",
    c: "Samuel",
    d: "Isaías",
    correct: "b",
    level: 6,
  },
  {
    question: "¿Cuántas veces perdonó Pedro que Jesús dijo que debemos perdonar?",
    a: "7 veces",
    b: "49 veces",
    c: "70 veces",
    d: "70 veces 7",
    correct: "d",
    level: 7,
  },
  {
    question: "¿Qué apóstol oró y Tabita resucitó?",
    a: "Pablo",
    b: "Pedro",
    c: "Juan",
    d: "Santiago",
    correct: "b",
    level: 8,
  },
  {
    question: "¿En qué monte oró Moisés con los brazos levantados?",
    a: "Monte Sinaí",
    b: "Monte Horeb",
    c: "Monte de batalla",
    d: "Monte Carmelo",
    correct: "c",
    level: 9,
  },

  // Levels 11-15 (Hard)
  {
    question: "¿Qué rey oró y Dios le añadió 15 años de vida?",
    a: "Ezequías",
    b: "Josías",
    c: "Manasés",
    d: "Acaz",
    correct: "a",
    level: 10,
  },
  {
    question: "¿Cuántos días oró Daniel por una revelación?",
    a: "7 días",
    b: "14 días",
    c: "21 días",
    d: "40 días",
    correct: "c",
    level: 11,
  },
  {
    question: "¿Qué profeta oró dentro del vientre de un gran pez?",
    a: "Jonás",
    b: "Oseas",
    c: "Amós",
    d: "Abdías",
    correct: "a",
    level: 12,
  },
  {
    question: "¿Qué apóstol oró en la cárcel y hubo un terremoto?",
    a: "Pedro",
    b: "Juan",
    c: "Pablo",
    d: "Bernabé",
    correct: "c",
    level: 13,
  },
  {
    question: "¿Cuántas horas oró Jesús en el monte antes de elegir a los 12?",
    a: "Toda la noche",
    b: "3 horas",
    c: "6 horas",
    d: "12 horas",
    correct: "a",
    level: 14,
  },
]

const womenQuestions: Question[] = [
  // Levels 1-5 (Easy)
  {
    question: "¿Qué mujer estéril oró por un hijo en el templo?",
    a: "Ana",
    b: "Sara",
    c: "Raquel",
    d: "Elizabeth",
    correct: "a",
    level: 0,
  },
  {
    question: "¿Quién intercedió por su pueblo ante el rey Asuero?",
    a: "Ester",
    b: "Rut",
    c: "Débora",
    d: "María",
    correct: "a",
    level: 1,
  },
  {
    question: "¿Qué profetisa alabó a Dios cuando vio al niño Jesús?",
    a: "Ana",
    b: "María",
    c: "Elizabeth",
    d: "Débora",
    correct: "a",
    level: 2,
  },
  {
    question: "¿Quién oró el Magnificat al visitar a Elizabeth?",
    a: "María",
    b: "Ana",
    c: "Ester",
    d: "Rut",
    correct: "a",
    level: 3,
  },
  {
    question: "¿Qué mujer ungió los pies de Jesús con perfume?",
    a: "María Magdalena",
    b: "María de Betania",
    c: "Marta",
    d: "Salomé",
    correct: "b",
    level: 4,
  },

  // Levels 6-10 (Medium)
  {
    question: "¿Qué madre oró por su hijo Samuel y lo dedicó a Dios?",
    a: "Ana",
    b: "Sara",
    c: "Rebeca",
    d: "Lea",
    correct: "a",
    level: 5,
  },
  {
    question: "¿Quién oró con ayuno por 3 días antes de ir ante el rey?",
    a: "Ester",
    b: "Rut",
    c: "Noemí",
    d: "Abigail",
    correct: "a",
    level: 6,
  },
  {
    question: "¿Qué mujer fue la primera en ver a Jesús resucitado?",
    a: "María Magdalena",
    b: "María madre de Jesús",
    c: "Salomé",
    d: "Juana",
    correct: "a",
    level: 7,
  },
  {
    question: "¿Quién oró por Pedro cuando estaba en la cárcel?",
    a: "La iglesia",
    b: "María madre de Juan Marcos",
    c: "Rode",
    d: "Dorcas",
    correct: "b",
    level: 8,
  },
  {
    question: "¿Qué mujer era conocida por sus buenas obras y oraciones?",
    a: "Dorcas (Tabita)",
    b: "Lidia",
    c: "Priscila",
    d: "Febe",
    correct: "a",
    level: 9,
  },

  // Levels 11-15 (Hard)
  {
    question: "¿Qué reina visitó a Salomón después de orar por sabiduría?",
    a: "Reina de Sabá",
    b: "Reina Ester",
    c: "Reina Jezabel",
    d: "Reina Vasti",
    correct: "a",
    level: 10,
  },
  {
    question: "¿Quién oró y profetizó sobre el niño Jesús en el templo?",
    a: "Ana la profetisa",
    b: "Elizabeth",
    c: "María",
    d: "Salomé",
    correct: "a",
    level: 11,
  },
  {
    question: "¿Qué mujer cananea oró persistentemente por su hija?",
    a: "Mujer sirofenicia",
    b: "Mujer samaritana",
    c: "Mujer de Lot",
    d: "Mujer de Potifar",
    correct: "a",
    level: 12,
  },
  {
    question: "¿Quién oró por un hijo y prometió dedicarlo al Señor?",
    a: "Ana",
    b: "Sara",
    c: "Rebeca",
    d: "Raquel",
    correct: "a",
    level: 13,
  },
  {
    question: "¿Qué mujer oraba y servía en el templo día y noche?",
    a: "Ana la profetisa",
    b: "María",
    c: "Elizabeth",
    d: "Débora",
    correct: "a",
    level: 14,
  },
]

export function getQuestionForLevel(level: number, team: "men" | "women"): Question {
  const questions = team === "men" ? menQuestions : womenQuestions
  const question = questions.find((q) => q.level === level)

  if (!question) {
    return questions[0]
  }

  return question
}
