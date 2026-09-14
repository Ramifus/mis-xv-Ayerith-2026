// src/scripts/pases.ts
//
// Las frases que dependen de la cantidad de pases viven acá y en ningún
// otro lado. Escritas de nuevo en cada componente, tarde o temprano una
// queda sin el caso del singular y al invitado le llega un "1 pases" o
// un "esperamos a los 1".

/** "pase en su honor" / "pases en su honor" */
export const frasePases = (cantidad: number) =>
    `${cantidad === 1 ? "pase" : "pases"} en su honor`;

/** El saludo de after-confirmar, que también cambia con el número */
export const fraseEspera = (cantidad: number) =>
    cantidad === 1 ? "¡Te esperamos!" : `¡Los esperamos a los ${cantidad}!`;
