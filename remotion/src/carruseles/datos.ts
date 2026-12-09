import type { PlacaDatos } from "./Placa";

// Contenido de los carruseles del feed. Lo que falta confirmar va [entre corchetes]:
// se ve en color ladrillo en la placa y hay que reemplazarlo antes de publicar.

export type CarruselDatos = { id: string; archivo: string; placas: PlacaDatos[] };

const PRECIOS_FOCACCIA = [
  { etiqueta: "Clásica", valor: "$10.000" },
  { etiqueta: "Con panceta", valor: "$12.000" },
];
const PRECIOS_PREPIZZA = [{ etiqueta: "Unidad", valor: "$3.000" }];

export const CARRUSELES: CarruselDatos[] = [
  {
    id: "Carrusel-01-PorQueCeres",
    archivo: "01_por-que-ceres",
    placas: [
      { tipo: "portada", kicker: "Nuestra historia", titulo: "¿Por qué Ceres?", bajada: "Un nombre con mucha masa detrás" },
      { tipo: "texto", adorno: "separador", titulo: "Ceres fue la diosa romana de los granos y las cosechas.", cuerpo: "Los griegos la llamaban Deméter." },
      { tipo: "texto", titulo: "De su nombre viene la palabra", destacado: "CEREAL", cuerpo: "El trigo. La harina. El origen de todo lo que hacemos." },
      { tipo: "texto", adorno: "laurel", titulo: "También era una diosa madre.", cuerpo: "Su mito cuenta cómo buscó a su hija Proserpina, y así explica las estaciones del año." },
      { tipo: "foto", foto: "fotos/foc-mesa-madera.jpg", encuadre: "50% 60%", titulo: "El grano y la madre", cuerpo: "Por eso nos llamamos Ceres: trabajamos con masa madre, con tiempo y con las manos." },
      { tipo: "cierre" },
    ],
  },
  {
    id: "Carrusel-02-NuestraCarta",
    archivo: "02_nuestra-carta",
    placas: [
      { tipo: "portada", foto: "fotos/foc-horneada.jpg", encuadre: "50% 42%", kicker: "La focaccería de Necochea", titulo: "Nuestra carta", bajada: "Elaboradas con masa madre" },
      { tipo: "precio", foto: "fotos/foc-horneada.jpg", encuadre: "50% 46%", nombre: "Focaccia", descripcion: "Cebolla morada, tomate cherry y romero de huerta", precios: PRECIOS_FOCACCIA },
      { tipo: "precio", foto: "fotos/pre-en-mano.jpg", encuadre: "50% 38%", nombre: "Prepizza", descripcion: "Clásica, con salsa de tomate triturado", precios: PRECIOS_PREPIZZA },
      { tipo: "lista", kicker: "Así de simple", titulo: "Cómo pedir", items: ["Escribinos por WhatsApp", "Elegí focaccia o prepizza", "Retirás o te lo llevamos"], nota: "Encargá con anticipación." },
      { tipo: "cierre" },
    ],
  },
  {
    id: "Carrusel-03-PasoAPasoPrepizza",
    archivo: "03_paso-a-paso-prepizza",
    placas: [
      { tipo: "portada", foto: "fotos/pre-disco.jpg", encuadre: "50% 55%", kicker: "Paso a paso", titulo: "Así nace tu prepizza" },
      { tipo: "foto", foto: "fotos/pre-bollos.jpg", encuadre: "50% 45%", numero: "1", titulo: "El bollo", cuerpo: "Masa madre que levó con su tiempo." },
      { tipo: "foto", foto: "fotos/pre-bollo-mesada.jpg", encuadre: "50% 62%", numero: "2", titulo: "A la mesada", cuerpo: "Harina, manos y paciencia." },
      { tipo: "foto", foto: "fotos/pre-disco.jpg", encuadre: "50% 55%", numero: "3", titulo: "Estirada a mano", cuerpo: "Sin máquinas: la forma se la dan las manos." },
      { tipo: "foto", foto: "fotos/pre-salsa-molde.jpg", encuadre: "50% 62%", numero: "4", titulo: "La salsa", cuerpo: "Tomate triturado, bien repartido." },
      { tipo: "foto", foto: "fotos/pre-en-mano.jpg", encuadre: "50% 38%", numero: "5", titulo: "Lista", cuerpo: "Para que la termines en tu horno con lo que más te guste." },
      { tipo: "cierre" },
    ],
  },
  {
    id: "Carrusel-04-DiaDeLaTradicion",
    archivo: "04_dia-de-la-tradicion",
    placas: [
      { tipo: "portada", foto: "fotos/foc-horno-barro.jpg", encuadre: "50% 55%", kicker: "10 de noviembre · Día de la Tradición", titulo: "Tradición artesanal" },
      { tipo: "texto", adorno: "laurel", titulo: "Hacer las cosas como antes.", cuerpo: "Masa madre, tiempo y manos. Sin atajos." },
      { tipo: "foto", foto: "fotos/foc-cruda.jpg", encuadre: "50% 45%", titulo: "Ingredientes de verdad", cuerpo: "Cebolla morada, tomate cherry y romero de huerta." },
      { tipo: "foto", foto: "fotos/foc-horneada.jpg", encuadre: "50% 42%", titulo: "Del horno a tu mesa", cuerpo: "Como se hacía en casa." },
      { tipo: "cierre", titulo: "Feliz Día de la Tradición" },
    ],
  },
  {
    id: "Carrusel-05-AnatomiaFocaccia",
    archivo: "05_anatomia-de-la-focaccia",
    placas: [
      { tipo: "portada", foto: "fotos/foc-detalle.jpg", kicker: "La focaccería de Necochea", titulo: "Anatomía de nuestra focaccia" },
      { tipo: "foto", foto: "fotos/foc-masa.jpg", encuadre: "50% 45%", numero: "1", titulo: "La masa madre", cuerpo: "Fermenta lento: de ahí sale el sabor y la miga aireada." },
      { tipo: "foto", foto: "fotos/foc-dedos-detalle.jpg", encuadre: "50% 40%", numero: "2", titulo: "Los hoyitos", cuerpo: "Se hunden con los dedos antes del horno. Ahí se junta el sabor." },
      { tipo: "foto", foto: "fotos/foc-cruda.jpg", encuadre: "50% 45%", numero: "3", titulo: "Lo de arriba", cuerpo: "Cebolla morada, tomate cherry, romero de huerta. Y panceta, si querés." },
      { tipo: "foto", foto: "fotos/foc-mesa.jpg", encuadre: "50% 55%", numero: "4", titulo: "Para compartir", cuerpo: "Va en el medio de la mesa: reuniones, picadas y fechas especiales." },
      { tipo: "cierre" },
    ],
  },
  {
    id: "Carrusel-06-QueEsLaMasaMadre",
    archivo: "06_que-es-la-masa-madre",
    placas: [
      { tipo: "portada", kicker: "Lo que nos define", titulo: "¿Qué es la masa madre?" },
      { tipo: "texto", adorno: "separador", titulo: "Harina, agua y tiempo.", cuerpo: "Con eso nace la masa madre. Después, la masa fermenta 24 horas: ese tiempo le da el sabor y la textura." },
      { tipo: "foto", foto: "fotos/masa-madre-frasco.jpg", encuadre: "50% 40%", titulo: "Se cuida todos los días", cuerpo: "La alimentamos con harina y agua. De ella sale ese toque ácido suave que la hace distinta." },
      { tipo: "lista", kicker: "Por qué la usamos", titulo: "Lo que se nota", items: ["Más sabor", "Miga aireada", "Más liviana", "Corteza crocante", "Hecha a mano"], nota: "No es una moda: es la forma de hacer pan de siempre, con tiempo y sin atajos." },
      { tipo: "cierre" },
    ],
  },
  {
    id: "Carrusel-07-EncargosFiestas",
    archivo: "07_encargos-para-las-fiestas",
    placas: [
      { tipo: "portada", foto: "fotos/foc-mesa.jpg", encuadre: "50% 55%", kicker: "Navidad y Año Nuevo", titulo: "Encargos para las fiestas" },
      { tipo: "texto", adorno: "laurel", titulo: "Para la mesa de las fiestas.", cuerpo: "La focaccia que va en el medio, para compartir con los tuyos." },
      { tipo: "lista", kicker: "Cómo encargar", titulo: "Reservá la tuya", items: ["Pedí hasta el [XX de diciembre]", "Elegí: clásica, con panceta o prepizzas", "Retirás o te lo llevamos"], nota: "Los lugares son limitados." },
      { tipo: "foto", foto: "fotos/foc-bandejas.jpg", encuadre: "50% 50%", titulo: "Lista para llevar", cuerpo: "Viene en su bandeja, directo a la mesa." },
      { tipo: "cierre", titulo: "Encargá tu focaccia", bajada: "Pedidos hasta el [XX de diciembre]" },
    ],
  },
  {
    id: "Carrusel-08-AsiNaceTuFocaccia",
    archivo: "08_asi-nace-tu-focaccia",
    placas: [
      { tipo: "portada", foto: "fotos/foc-dedos.jpg", encuadre: "50% 40%", kicker: "Paso a paso", titulo: "Así nace tu focaccia" },
      { tipo: "foto", foto: "fotos/foc-masa.jpg", encuadre: "50% 45%", numero: "1", titulo: "La masa", cuerpo: "Masa madre, estirada en la bandeja." },
      { tipo: "foto", foto: "fotos/foc-dedos.jpg", encuadre: "50% 40%", numero: "2", titulo: "Hundida a mano", cuerpo: "Los dedos marcan los hoyitos, uno por uno." },
      { tipo: "foto", foto: "fotos/foc-cruda.jpg", encuadre: "50% 45%", numero: "3", titulo: "Los ingredientes", cuerpo: "Cebolla morada, tomate cherry y romero de huerta." },
      { tipo: "foto", foto: "fotos/foc-horneada.jpg", encuadre: "50% 42%", numero: "4", titulo: "Al horno", cuerpo: "Hasta que se dora." },
      { tipo: "foto", foto: "fotos/foc-mesa.jpg", encuadre: "50% 55%", numero: "5", titulo: "A la mesa", cuerpo: "Para compartir." },
      { tipo: "cierre" },
    ],
  },
  {
    // Formato "queja / esa es la idea.": cada crítica es en realidad lo que buscamos
    id: "Carrusel-09-EsaEsLaIdea",
    archivo: "09_esa-es-la-idea",
    placas: [
      { tipo: "contraste", frase: "Hay que encargarla con anticipación", arriba: "fotos/masa-madre-frasco.jpg", encuadreArriba: "50% 40%", abajo: "fotos/foc-mesa-madera.jpg", encuadreAbajo: "50% 60%" },
      { tipo: "contraste", frase: "Las hacen a mano, una por una", arriba: "fotos/pre-bollos.jpg", encuadreArriba: "50% 50%", abajo: "fotos/pre-disco.jpg", encuadreAbajo: "50% 60%" },
      { tipo: "contraste", frase: "A la focaccia la llenan de hoyitos", arriba: "fotos/foc-dedos.jpg", encuadreArriba: "50% 40%", abajo: "fotos/foc-detalle.jpg", encuadreAbajo: "50% 50%" },
      { tipo: "contraste", frase: "Te comés una porción y querés otra", arriba: "fotos/foc-porcion.jpg", encuadreArriba: "50% 50%", abajo: "fotos/foc-plato-mantel.jpg", encuadreAbajo: "50% 70%" },
      { tipo: "contraste", frase: "No puedo pedir una sola", abajo: "fotos/foc-envasada-romero.jpg", encuadreAbajo: "50% 50%" },
      { tipo: "cierre", titulo: "Encargá la tuya" },
    ],
  },
  {
    // Texto grande sobre foto a sangre: gancho con humor, el porqué de la masa madre y la mesa compartida
    id: "Carrusel-10-NoTeSolucionaLaVida",
    archivo: "10_no-te-soluciona-la-vida",
    placas: [
      {
        tipo: "impacto",
        foto: "fotos/foc-plato-mantel.jpg",
        encuadre: "50% 55%",
        lineas: [
          { texto: "una focaccia no te soluciona la vida", estilo: "grande" },
          { texto: "peeero...", estilo: "acento" },
        ],
      },
      {
        tipo: "impacto",
        foto: "fotos/foc-porcion.jpg",
        encuadre: "50% 50%",
        posicion: "abajo",
        lineas: [
          { texto: "te arregla el viernes a la noche.", estilo: "grande" },
          { texto: "Y la picada del sábado.", estilo: "chico" },
          { texto: "Y el mate del domingo.", estilo: "chico" },
        ],
      },
      {
        tipo: "impacto",
        foto: "fotos/masa-madre-frasco.jpg",
        encuadre: "50% 45%",
        lineas: [
          { texto: "aunque sabemos que trabajar con masa madre es difícil...", estilo: "grande" },
        ],
      },
      {
        tipo: "impacto",
        foto: "fotos/foc-cruda.jpg",
        encuadre: "50% 50%",
        lineas: [
          { texto: "...no la cambiamos por nada.", estilo: "grande" },
          { texto: "Hay que alimentarla, esperarla y tenerle", estilo: "chico" },
          { texto: "paciencia", estilo: "cartel" },
        ],
      },
      {
        tipo: "comparacion",
        foto: "fotos/foc-detalle.jpg",
        titulo: "¿Por qué vale la pena?",
        filas: [
          { etiqueta: "Masa rápida", texto: "Levadura comercial y pocas horas de levado. Sale igual, todas las veces." },
          { etiqueta: "Masa madre", texto: "Fermento natural, tiempo y manos. Más sabor, miga aireada y corteza dorada.", nuestra: true },
        ],
      },
      {
        tipo: "impacto",
        foto: "fotos/foc-mesa-madera.jpg",
        encuadre: "50% 60%",
        lineas: [
          { texto: "NO hacemos focaccias para", estilo: "grande" },
          { texto: "Instagram", estilo: "cartel" },
          { texto: "las hacemos para que dejes el celular y compartas la mesa.", estilo: "chico" },
        ],
      },
      { tipo: "cierre", titulo: "Encargá la tuya", bajada: "Focaccias con masa madre, hechas a mano" },
    ],
  },
];
