/* =====================================================================
   CONFIGURACIÓ DE LA RUTA
   ---------------------------------------------------------------------
   Aquest és l'ÚNIC fitxer que has de tocar per canviar:
     · la data, l'hora i el punt de sortida i de tornada
     · el temps i la llengua de cada aturada
     · un avís que surt a dalt de totes les pàgines
     · una nota del professorat a cada aturada
   El web es reomple automàticament amb aquestes dades.

   Normes per no trencar res:
     · Tots els textos van entre cometes dobles: "així".
     · L'apòstrof es pot escriure normal: "l'alumnat".
     · Si un text conté cometes dobles, escriu-les així: \"
     · Cada línia de dades acaba amb una coma.
     · Per amagar un avís o una nota, deixa'l buit: ""
   ===================================================================== */

const RUTA = {
  // ----------------------------------------------- DADES GENERALS
  data: "Setmana del 22 al 25 de febrer de 2027 (dia per confirmar)",
  sortida: "Per confirmar",   // hora i punt de sortida
  tornada: "Per confirmar",   // hora i punt de tornada
  actualitzat: "2 de desembre de 2026",

  // Avís destacat a dalt de totes les pàgines (deixa-ho "" per amagar-lo).
  // Exemple: "Recordau: demà sortim a les 8.30 h des del vestíbul."
  avis: "",

  // ----------------------------------------------- CADA ATURADA
  // temps:   durada aproximada de l'aturada
  // llengua: en quina llengua s'ha de fer la producció
  //          (per exemple: "Català", "Castellà" o "Català o castellà")
  // nota:    nota del professorat per a aquesta aturada ("" = no surt)
  aturades: {
    vista: {
      temps: "20-30 minuts",
      llengua: "Per confirmar",
      nota: ""
    },
    tacte: {
      temps: "20-30 minuts",
      llengua: "Per confirmar",
      nota: ""
    },
    gust: {
      temps: "Uns 45 minuts (amb el berenar)",
      llengua: "Per confirmar",
      nota: "El professorat us explicarà les pautes del berenar abans de començar."
    },
    oida: {
      temps: "20-30 minuts",
      llengua: "Per confirmar",
      nota: ""
    },
    olfacte: {
      temps: "20-30 minuts",
      llengua: "Per confirmar",
      nota: ""
    }
  }
};
