import { Composition, Folder, Still } from "remotion";
import { LaminaElementos, LaminaPaleta, LaminaTipografias } from "./marca/Laminas";
import { StoryMenu } from "./marca/StoryMenu";
import { StoryMenuV3 } from "./marca/StoryMenuV3";
import { StoryMenuV4 } from "./marca/StoryMenuV4";
import { FlyerIndividuales } from "./marca/FlyerIndividuales";
import { FlyerSuperclasico } from "./marca/FlyerSuperclasico";
import { FlyerPromoCombo } from "./marca/FlyerPromoCombo";
import { FlyerPromoComboB } from "./marca/FlyerPromoComboB";
import { FlyerPromoComboLluvia } from "./marca/FlyerPromoComboLluvia";
import { FlyerPromoBienvenida } from "./marca/FlyerPromoBienvenida";
import { FlyerFinalHoy } from "./marca/FlyerFinalHoy";
import { FlyerFocanesaPlaya } from "./marca/FlyerFocanesaPlaya";
import { EscudoSolo } from "./marca/Escudos";
import { BannerTira, BannerChico } from "./marca/BannerWeb";
import { CARRUSELES } from "./carruseles/datos";
import { Carrusel } from "./carruseles/Placa";
import { MG01PorQueCeres } from "./motion/MG01PorQueCeres";
import { MG02HechoAMano } from "./motion/MG02HechoAMano";
import { MG03ComoPedir } from "./motion/MG03ComoPedir";
import { MG04NuestraFocaccia } from "./motion/MG04NuestraFocaccia";
import { MG05PasoAPaso } from "./motion/MG05PasoAPaso";
import { MG06EncargosAbiertos } from "./motion/MG06EncargosAbiertos";
import { MG07MenuAnimado } from "./motion/MG07MenuAnimado";
import { MG08PromoFinDeSemana } from "./motion/MG08PromoFinDeSemana";
import { MG07MenuAnimadoV3 } from "./motion/MG07MenuAnimadoV3";
import { MG07MenuAnimadoV4 } from "./motion/MG07MenuAnimadoV4";
import { MG09NovedadIndividuales } from "./motion/MG09NovedadIndividuales";
import { MG10Superclasico } from "./motion/MG10Superclasico";
import { ReelFocaccia } from "./ReelFocaccia";
import { ReelProceso } from "./ReelProceso";
import { ReelArteDeLaMasa, DURACION_REEL03 } from "./ReelArteDeLaMasa";
import { ReelArteDeHacerPizza, DURACION_REEL03B } from "./ReelArteDeHacerPizza";
import { ReelArteDeHacerPizzaC, DURACION_REEL03C } from "./ReelArteDeHacerPizzaC";
import { ReelArmadoFocaccia, DURACION_REEL04 } from "./ReelArmadoFocaccia";
import { ReelTimelapseFocaccia, DURACION_REEL04B } from "./ReelTimelapseFocaccia";
import { ReelLanzamiento, DURACION_REEL05, FPS_REEL05, DURACION_REEL05B, PROPS_REEL05B } from "./ReelLanzamiento";
import { Cierre } from "./scenes/Cierre";
import { ReelPOV, DURACION_REEL06 } from "./ReelPOV";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Reels">
        <Composition id="Reel03-ArteDeLaMasa" component={ReelArteDeLaMasa} durationInFrames={DURACION_REEL03} fps={30} width={1080} height={1920} />
        <Composition id="Reel03B-ArteDeHacerPizza" component={ReelArteDeHacerPizza} durationInFrames={DURACION_REEL03B} fps={30} width={1080} height={1920} />
        <Composition id="Reel03C-ArteDeHacerPizza" component={ReelArteDeHacerPizzaC} durationInFrames={DURACION_REEL03C} fps={30} width={1080} height={1920} />
        <Composition id="Reel04-ArmadoFocaccia" component={ReelArmadoFocaccia} durationInFrames={DURACION_REEL04} fps={30} width={1080} height={1920} />
        <Composition id="Reel04B-TimelapseFocaccia" component={ReelTimelapseFocaccia} durationInFrames={DURACION_REEL04B} fps={30} width={1080} height={1920} />
        <Composition id="Reel05-Lanzamiento" component={ReelLanzamiento} durationInFrames={DURACION_REEL05} fps={FPS_REEL05} width={1080} height={1920} />
        <Composition id="Reel05B-Lanzamiento" component={ReelLanzamiento} durationInFrames={DURACION_REEL05B} fps={FPS_REEL05} width={1080} height={1920} defaultProps={PROPS_REEL05B} />
        <Composition id="Reel06-POV" component={ReelPOV} durationInFrames={DURACION_REEL06} fps={30} width={1080} height={1920} />
        <Composition
          id="Reel01-AsiNaceTuPrepizza"
          component={ReelProceso}
          durationInFrames={855}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ rotulos: "recuadro" }}
        />
        <Composition
          id="Reel01B-AsiNaceTuPrepizza-SoloTexto"
          component={ReelProceso}
          durationInFrames={855}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ rotulos: "texto" }}
        />
        <Composition
          id="Reel02-AsiNaceTuFocaccia"
          component={ReelFocaccia}
          durationInFrames={720}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ musica: null }}
        />
      </Folder>
      <Folder name="Motion-Graphics">
        <Composition
          id="MG01-PorQueCeres"
          component={MG01PorQueCeres}
          durationInFrames={480}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ musica: null }}
        />
        <Composition
          id="MG02-HechoAMano"
          component={MG02HechoAMano}
          durationInFrames={420}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ musica: null }}
        />
        <Composition
          id="MG03-ComoPedir"
          component={MG03ComoPedir}
          durationInFrames={450}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ musica: null }}
        />
        <Composition
          id="MG04-NuestraFocaccia"
          component={MG04NuestraFocaccia}
          durationInFrames={450}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ musica: null }}
        />
        <Composition
          id="MG05-PasoAPaso"
          component={MG05PasoAPaso}
          durationInFrames={480}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ musica: null }}
        />
        <Composition
          id="MG06-EncargosAbiertos"
          component={MG06EncargosAbiertos}
          durationInFrames={390}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{
            musica: null,
            dias: ["Viernes", "Sábado", "Domingo"],
          }}
        />
        <Composition
          id="MG07-MenuAnimado"
          component={MG07MenuAnimado}
          durationInFrames={450}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{
            musica: null,
            preciosFocaccia: [
              { etiqueta: "Clásica", valor: "$10.000" },
              { etiqueta: "Con panceta", valor: "$12.000" },
            ],
            preciosPrepizza: [{ etiqueta: "Unidad", valor: "$3.000" }],
          }}
        />
        <Composition
          id="MG07B-MenuAnimado-v3"
          component={MG07MenuAnimadoV3}
          durationInFrames={510}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{
            musica: null,
            preciosFocaccia: [
              { etiqueta: "Clásica", valor: "$10.000" },
              { etiqueta: "Con panceta", valor: "$12.000" },
            ],
            preciosIndividuales: [
              { etiqueta: "Con panceta", valor: "$5.500" },
              { etiqueta: "Sin panceta", valor: "$5.000" },
            ],
            preciosPrepizza: [{ etiqueta: "Unidad", valor: "$3.000" }],
          }}
        />
        <Composition
          id="MG07C-MenuAnimado-v4"
          component={MG07MenuAnimadoV4}
          durationInFrames={510}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{
            musica: null,
            preciosFocaccia: [
              { etiqueta: "Clásica", valor: "$10.000" },
              { etiqueta: "Con panceta", valor: "$12.000" },
            ],
            preciosFocanesa: [{ etiqueta: "Unidad", valor: "$12.000" }],
            preciosIndividuales: [
              { etiqueta: "Con panceta", valor: "$5.500" },
              { etiqueta: "Sin panceta", valor: "$5.000" },
            ],
            preciosPrepizza: [{ etiqueta: "Unidad", valor: "$3.000" }],
          }}
        />
        <Composition
          id="MG07C-MenuAnimado-v4-SinNuevo"
          component={MG07MenuAnimadoV4}
          durationInFrames={510}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{
            nuevo: false,
            musica: null,
            preciosFocaccia: [
              { etiqueta: "Clásica", valor: "$10.000" },
              { etiqueta: "Con panceta", valor: "$12.000" },
            ],
            preciosFocanesa: [{ etiqueta: "Unidad", valor: "$12.000" }],
            preciosIndividuales: [
              { etiqueta: "Con panceta", valor: "$5.500" },
              { etiqueta: "Sin panceta", valor: "$5.000" },
            ],
            preciosPrepizza: [{ etiqueta: "Unidad", valor: "$3.000" }],
          }}
        />
        <Composition
          id="MG10-Superclasico"
          component={MG10Superclasico}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ musica: null, precio: "$13.000" }}
        />
        <Composition
          id="MG09-NovedadIndividuales"
          component={MG09NovedadIndividuales}
          durationInFrames={300}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{
            musica: null,
            precios: [
              { etiqueta: "Con panceta", valor: "$5.500" },
              { etiqueta: "Sin panceta", valor: "$5.000" },
            ],
          }}
        />
        <Composition
          id="MG08-PromoFinDeSemana"
          component={MG08PromoFinDeSemana}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{
            dias: "Viernes, sábado y domingo",
            fechas: "23 · 24 · 25 de octubre",
            precio: "$15.000",
          }}
        />
        <Composition
          id="MG08B-PromoFinDeSemana-FotoUnica"
          component={MG08PromoFinDeSemana}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{
            dias: "Viernes, sábado y domingo",
            fechas: "23 · 24 · 25 de octubre",
            precio: "$15.000",
            fotoUnica: "fotos/combo-envasadas.jpg",
          }}
        />
      </Folder>
      {/* Carruseles del feed: un frame por placa, se exportan como PNG (render.ps1 -Sequence) */}
      <Folder name="Carruseles">
        {CARRUSELES.map((c) => (
          <Composition
            key={c.id}
            id={c.id}
            component={Carrusel}
            durationInFrames={c.placas.length}
            fps={1}
            width={1080}
            height={1350}
            defaultProps={{ placas: c.placas }}
          />
        ))}
      </Folder>
      <Folder name="Marca">
        <Composition id="Banner-Web-1220x120" component={BannerTira} width={1220} height={120} fps={30} durationInFrames={240} />
        <Composition id="Banner-Web-300x150" component={BannerChico} width={300} height={150} fps={30} durationInFrames={240} />
        <Still id="Lamina-01-Paleta" component={LaminaPaleta} width={1920} height={1080} />
        <Still id="Lamina-02-Tipografias" component={LaminaTipografias} width={1920} height={1080} />
        <Still id="Lamina-03-Elementos" component={LaminaElementos} width={1920} height={1080} />
        <Still
          id="Story-Menu-Precios"
          component={StoryMenu}
          width={1080}
          height={1920}
          defaultProps={{
            preciosFocaccia: [
              { etiqueta: "Clásica", valor: "$10.000" },
              { etiqueta: "Con panceta", valor: "$12.000" },
            ],
            preciosPrepizza: [{ etiqueta: "Unidad", valor: "$3.000" }],
          }}
        />
        <Still
          id="Story-Menu-Precios-v3"
          component={StoryMenuV3}
          width={1080}
          height={1920}
          defaultProps={{
            preciosFocaccia: [
              { etiqueta: "Clásica", valor: "$10.000" },
              { etiqueta: "Con panceta", valor: "$12.000" },
            ],
            preciosIndividuales: [
              { etiqueta: "Con panceta", valor: "$5.500" },
              { etiqueta: "Sin panceta", valor: "$5.000" },
            ],
            preciosPrepizza: [{ etiqueta: "Unidad", valor: "$3.000" }],
          }}
        />
        <Still
          id="Story-Menu-Precios-v4"
          component={StoryMenuV4}
          width={1080}
          height={1920}
          defaultProps={{
            preciosFocaccia: [
              { etiqueta: "Clásica", valor: "$10.000" },
              { etiqueta: "Con panceta", valor: "$12.000" },
            ],
            preciosFocanesa: [{ etiqueta: "Unidad", valor: "$12.000" }],
            preciosIndividuales: [
              { etiqueta: "Con panceta", valor: "$5.500" },
              { etiqueta: "Sin panceta", valor: "$5.000" },
            ],
            preciosPrepizza: [{ etiqueta: "Unidad", valor: "$3.000" }],
          }}
        />
        <Still
          id="Story-Menu-Precios-v4-SinNuevo"
          component={StoryMenuV4}
          width={1080}
          height={1920}
          defaultProps={{
            nuevo: false,
            preciosFocaccia: [
              { etiqueta: "Clásica", valor: "$10.000" },
              { etiqueta: "Con panceta", valor: "$12.000" },
            ],
            preciosFocanesa: [{ etiqueta: "Unidad", valor: "$12.000" }],
            preciosIndividuales: [
              { etiqueta: "Con panceta", valor: "$5.500" },
              { etiqueta: "Sin panceta", valor: "$5.000" },
            ],
            preciosPrepizza: [{ etiqueta: "Unidad", valor: "$3.000" }],
          }}
        />
        <Still id="Flyer-Individuales-Feed" component={FlyerIndividuales} width={1080} height={1350} defaultProps={{ formato: "feed" as const }} />
        <Still id="Flyer-Individuales-Story" component={FlyerIndividuales} width={1080} height={1920} defaultProps={{ formato: "story" as const }} />
        <Still id="Flyer-Superclasico-Feed" component={FlyerSuperclasico} width={1080} height={1350} defaultProps={{ formato: "feed" as const }} />
        <Still id="Flyer-Superclasico-Story" component={FlyerSuperclasico} width={1080} height={1920} defaultProps={{ formato: "story" as const }} />
        <Still id="Escudo-Boca" component={EscudoSolo} width={1000} height={1200} defaultProps={{ club: "boca" as const }} />
        <Still id="Escudo-River" component={EscudoSolo} width={1000} height={1200} defaultProps={{ club: "river" as const }} />
        <Still id="Escudo-River-B" component={EscudoSolo} width={1000} height={1200} defaultProps={{ club: "riverB" as const }} />
        <Still id="Flyer-Superclasico-Feed-RiverB" component={FlyerSuperclasico} width={1080} height={1350} defaultProps={{ formato: "feed" as const, river: "B" as const }} />
        <Still id="Flyer-Superclasico-Story-RiverB" component={FlyerSuperclasico} width={1080} height={1920} defaultProps={{ formato: "story" as const, river: "B" as const }} />
        <Still id="Flyer-PromoCombo-Feed" component={FlyerPromoCombo} width={1080} height={1350} defaultProps={{ formato: "feed" as const, precio: "$15.000" }} />
        <Still id="Flyer-PromoCombo-Story" component={FlyerPromoCombo} width={1080} height={1920} defaultProps={{ formato: "story" as const, precio: "$15.000" }} />
        <Still id="Flyer-PromoComboB-Feed" component={FlyerPromoComboB} width={1080} height={1350} defaultProps={{ formato: "feed" as const, precio: "$15.000" }} />
        <Still id="Flyer-PromoComboB-Story" component={FlyerPromoComboB} width={1080} height={1920} defaultProps={{ formato: "story" as const, precio: "$15.000" }} />
        <Still id="Flyer-PromoComboLluvia-Feed" component={FlyerPromoComboLluvia} width={1080} height={1350} defaultProps={{ formato: "feed" as const, precio: "$15.000" }} />
        <Still id="Flyer-PromoComboLluvia-Story" component={FlyerPromoComboLluvia} width={1080} height={1920} defaultProps={{ formato: "story" as const, precio: "$15.000" }} />
        <Still id="Flyer-PromoBienvenida-Story" component={FlyerPromoBienvenida} width={1080} height={1920} />
        <Still id="Flyer-FinalHoy-Story" component={FlyerFinalHoy} width={1080} height={1920} />
        <Still id="Flyer-FocanesaPlaya-Feed-A" component={FlyerFocanesaPlaya} width={1080} height={1350} defaultProps={{ formato: "feed" as const, opcion: "A" as const }} />
        <Still id="Flyer-FocanesaPlaya-Feed-B" component={FlyerFocanesaPlaya} width={1080} height={1350} defaultProps={{ formato: "feed" as const, opcion: "B" as const }} />
        <Still id="Flyer-FocanesaPlaya-Story-A" component={FlyerFocanesaPlaya} width={1080} height={1920} defaultProps={{ formato: "story" as const, opcion: "A" as const }} />
        <Still id="Flyer-FocanesaPlaya-Story-B" component={FlyerFocanesaPlaya} width={1080} height={1920} defaultProps={{ formato: "story" as const, opcion: "B" as const }} />
      </Folder>
      <Folder name="Escenas">
        <Composition
          id="Cierre"
          component={Cierre}
          durationInFrames={135}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{
            telefono: "(223) 669-6933",
            instagram: "@ceres_sabores",
            zona: "Necochea · Quequén",
            style: {
              backgroundColor: "#E8D3B4",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            },
          }}
        />
      </Folder>
    </>
  );
};
