import React from "react";
import { Composition, Still } from "remotion";
import {
  getTotalScriptFrames,
  TechCuriosidadesShort,
} from "./compositions/TechCuriosidadesShort";
import { VIDEO_CONFIG } from "./theme/palette";
import { BLUEPRINT_VIDEO } from "./theme/tokens";
import { FaceIDVideo } from "./videos/01-face-id/FaceIDVideo";
import { FACE_ID_CONFIG } from "./videos/01-face-id/script";
import { BorrarArchivoVideo } from "./videos/02-borrar-archivo/BorrarArchivoVideo";
import { BORRAR_CONFIG } from "./videos/02-borrar-archivo/script";
import { GpsSinInternetVideo } from "./videos/03-gps-sin-internet/GpsSinInternetVideo";
import { GPS_CONFIG } from "./videos/03-gps-sin-internet/script";
import { CancelacionRuidoVideo } from "./videos/04-cancelacion-ruido/CancelacionRuidoVideo";
import { ANC_CONFIG } from "./videos/04-cancelacion-ruido/script";
import { RelojPulsacionesVideo } from "./videos/05-reloj-pulsaciones/RelojPulsacionesVideo";
import { PULSE_WATCH_CONFIG } from "./videos/05-reloj-pulsaciones/script";
import { TraficoMapsVideo } from "./videos/06-trafico-maps/TraficoMapsVideo";
import { TRAFICO_MAPS_CONFIG } from "./videos/06-trafico-maps/script";
import { CorrectorTecladoVideo } from "./videos/07-corrector-teclado/CorrectorTecladoVideo";
import { CORRECTOR_TECLADO_CONFIG } from "./videos/07-corrector-teclado/script";
import { AirtagRastreadorVideo } from "./videos/08-airtag-rastreador/AirtagRastreadorVideo";
import { AIRTAG_RASTREADOR_CONFIG } from "./videos/08-airtag-rastreador/script";
import { CamaraTermicaVideo } from "./videos/09-camara-termica/CamaraTermicaVideo";
import { CAMARA_TERMICA_CONFIG } from "./videos/09-camara-termica/script";
import { ShazamCancionesVideo } from "./videos/10-shazam-canciones/ShazamCancionesVideo";
import { SHAZAM_CANCIONES_CONFIG } from "./videos/10-shazam-canciones/script";
import { CajeroBilleteFalsoVideo } from "./videos/11-cajero-billete-falso/CajeroBilleteFalsoVideo";
import { CAJERO_BILLETE_CONFIG } from "./videos/11-cajero-billete-falso/script";
import { RayasFilmarPantallaVideo } from "./videos/12-rayas-filmar-pantalla/RayasFilmarPantallaVideo";
import { RAYAS_PANTALLA_CONFIG } from "./videos/12-rayas-filmar-pantalla/script";
import { AlarmaRopaTiendaVideo } from "./videos/13-alarma-ropa-tienda/AlarmaRopaTiendaVideo";
import { ALARMA_ROPA_CONFIG } from "./videos/13-alarma-ropa-tienda/script";
import { TocadiscosViniloVideo } from "./videos/14-tocadiscos-vinilo/TocadiscosViniloVideo";
import { TOCADISCOS_VINILO_CONFIG } from "./videos/14-tocadiscos-vinilo/script";
import { ComoFuncionaNfcVideo } from "./videos/15-como-funciona-nfc/ComoFuncionaNfcVideo";
import { COMO_FUNCIONA_NFC_CONFIG } from "./videos/15-como-funciona-nfc/script";
import { DisyuntorCorteLuzVideo } from "./videos/16-disyuntor-corte-luz/DisyuntorCorteLuzVideo";
import { DISYUNTOR_CORTE_LUZ_CONFIG } from "./videos/16-disyuntor-corte-luz/script";
import { VecinoRobaWifiVideo } from "./videos/17-vecino-roba-wifi/VecinoRobaWifiVideo";
import { VECINO_ROBA_WIFI_CONFIG } from "./videos/17-vecino-roba-wifi/script";
import { MicroondasCalorVideo } from "./videos/18-microondas-calor/MicroondasCalorVideo";
import { MICROONDAS_CALOR_CONFIG } from "./videos/18-microondas-calor/script";
import { PrimerBugLiteralVideo } from "./videos/19-primer-bug-literal/PrimerBugLiteralVideo";
import { PRIMER_BUG_LITERAL_CONFIG } from "./videos/19-primer-bug-literal/script";
import { DiscoDuro5mbVideo } from "./videos/20-disco-duro-5mb/DiscoDuro5mbVideo";
import { DISCO_DURO_5MB_CONFIG } from "./videos/20-disco-duro-5mb/script";
import { PrimeraWebEnLineaVideo } from "./videos/21-primera-web-en-linea/PrimeraWebEnLineaVideo";
import { PRIMERA_WEB_CONFIG } from "./videos/21-primera-web-en-linea/script";
import { PrimeraWebcamCafeteraVideo } from "./videos/22-primera-webcam-cafetera/PrimeraWebcamCafeteraVideo";
import { PRIMERA_WEBCAM_CONFIG } from "./videos/22-primera-webcam-cafetera/script";
import { AzufreGolpeDeAireVideo } from "./videos/23-azufre-golpe-de-aire/AzufreGolpeDeAireVideo";
import { AZUFRE_CONFIG } from "./videos/23-azufre-golpe-de-aire/script";
import { CtrlAltSuprVideo } from "./videos/24-ctrl-alt-supr/CtrlAltSuprVideo";
import { CTRL_ALT_CONFIG } from "./videos/24-ctrl-alt-supr/script";
import { EmpachoTirarCueritoVideo } from "./videos/25-empacho-tirar-cuerito/EmpachoTirarCueritoVideo";
import { EMPACHO_CONFIG } from "./videos/25-empacho-tirar-cuerito/script";
import { AireAcondicionadoPaletasVideo } from "./videos/26-aire-acondicionado-paletas/AireAcondicionadoPaletasVideo";
import { AIRE_CONFIG } from "./videos/26-aire-acondicionado-paletas/script";
import { DolorHuesosLluviaVideo } from "./videos/27-dolor-huesos-lluvia/DolorHuesosLluviaVideo";
import { HUESOS_LLUVIA_CONFIG } from "./videos/27-dolor-huesos-lluvia/script";
import { PieDibujarUn6Video } from "./videos/28-pie-dibujar-un-6/PieDibujarUn6Video";
import { PIE_SEIS_CONFIG } from "./videos/28-pie-dibujar-un-6/script";
import { ElCelularNosEscuchaVideo } from "./videos/29-el-celular-nos-escucha/ElCelularNosEscuchaVideo";
import { CELULAR_ESCUCHA_CONFIG } from "./videos/29-el-celular-nos-escucha/script";
import { AvionesCurvaMapaVideo } from "./videos/30-aviones-curva-mapa/AvionesCurvaMapaVideo";
import { AVIONES_CURVA_CONFIG } from "./videos/30-aviones-curva-mapa/script";
import { TildeAzulWhatsappVideo } from "./videos/31-tilde-azul-whatsapp/TildeAzulWhatsappVideo";
import { TILDE_AZUL_CONFIG } from "./videos/31-tilde-azul-whatsapp/script";
import { MateLavadoAguaHervidaVideo } from "./videos/32-mate-lavado-agua-hervida/MateLavadoAguaHervidaVideo";
import { MATE_LAVADO_CONFIG } from "./videos/32-mate-lavado-agua-hervida/script";
import { PiernaDormidaHormigueoVideo } from "./videos/33-pierna-dormida-hormigueo/PiernaDormidaHormigueoVideo";
import { PIERNA_DORMIDA_CONFIG } from "./videos/33-pierna-dormida-hormigueo/script";
import { MosquitosPicanAAlgunosVideo } from "./videos/34-mosquitos-pican-a-algunos/MosquitosPicanAAlgunosVideo";
import { MOSQUITOS_CONFIG } from "./videos/34-mosquitos-pican-a-algunos/script";
import { PuntadaCostadoCorrerVideo } from "./videos/35-puntada-costado-correr/PuntadaCostadoCorrerVideo";
import { PUNTADA_CONFIG } from "./videos/35-puntada-costado-correr/script";
import { ColoresFuegosArtificialesVideo } from "./videos/36-colores-fuegos-artificiales/ColoresFuegosArtificialesVideo";
import { FUEGOS_CONFIG } from "./videos/36-colores-fuegos-artificiales/script";
import { PorQueNavidadEsRojaVideo } from "./videos/37-por-que-navidad-es-roja/PorQueNavidadEsRojaVideo";
import { NAVIDAD_ROJA_CONFIG } from "./videos/37-por-que-navidad-es-roja/script";
import { TreguaNavidadP1Video } from "./videos/38-tregua-navidad-1914-p1/TreguaNavidadP1Video";
import { TREGUA_P1_CONFIG } from "./videos/38-tregua-navidad-1914-p1/script";
import { TreguaNavidadP2Video } from "./videos/39-tregua-navidad-1914-p2/TreguaNavidadP2Video";
import { TREGUA_P2_CONFIG } from "./videos/39-tregua-navidad-1914-p2/script";
import { InternetCortadoUnDiaVideo } from "./videos/40-internet-cortado-un-dia/InternetCortadoUnDiaVideo";
import { INTERNET_CORTADO_CONFIG } from "./videos/40-internet-cortado-un-dia/script";
import { SonasQueTeCaesSaltoVideo } from "./videos/41-sonas-que-te-caes-salto/SonasQueTeCaesSaltoVideo";
import { SONAS_CAES_CONFIG } from "./videos/41-sonas-que-te-caes-salto/script";
import { EspasmosAlDormirVideo } from "./videos/42-espasmos-al-dormir/EspasmosAlDormirVideo";
import { ESPASMOS_CONFIG } from "./videos/42-espasmos-al-dormir/script";
import { TodosLosHumanosSaltanVideo } from "./videos/43-todos-los-humanos-saltan/TodosLosHumanosSaltanVideo";
import { HUMANOS_SALTAN_CONFIG } from "./videos/43-todos-los-humanos-saltan/script";
import { ArbolesSinSenalesVideo } from "./videos/44-arboles-sin-senales-quimicas/ArbolesSinSenalesVideo";
import { CoverFrame as Tech44CoverFrame } from "./videos/44-arboles-sin-senales-quimicas/components/CoverFrame";
import { ARBOLES_SENALES_CONFIG } from "./videos/44-arboles-sin-senales-quimicas/script";
import { CincoPresidentesOnceDiasVideo } from "./videos/45-cinco-presidentes-once-dias/CincoPresidentesOnceDiasVideo";
import { CoverFrame as Tech45CoverFrame } from "./videos/45-cinco-presidentes-once-dias/components/CoverFrame";
import { CINCO_PRESIDENTES_CONFIG } from "./videos/45-cinco-presidentes-once-dias/script";
import { EichmannSanFernandoVideo } from "./videos/46-eichmann-san-fernando/EichmannSanFernandoVideo";
import { CoverFrame as Tech46CoverFrame } from "./videos/46-eichmann-san-fernando/components/CoverFrame";
import { EICHMANN_CONFIG } from "./videos/46-eichmann-san-fernando/script";
import { SubmarinosMarDelPlataVideo } from "./videos/47-submarinos-mar-del-plata/SubmarinosMarDelPlataVideo";
import { CoverFrame as Tech47CoverFrame } from "./videos/47-submarinos-mar-del-plata/components/CoverFrame";
import { SUBMARINOS_CONFIG } from "./videos/47-submarinos-mar-del-plata/script";
import { FotoCabezasPinamarVideo } from "./videos/48-foto-cabezas-pinamar/FotoCabezasPinamarVideo";
import { CoverFrame as Tech48CoverFrame } from "./videos/48-foto-cabezas-pinamar/components/CoverFrame";
import { CABEZAS_CONFIG } from "./videos/48-foto-cabezas-pinamar/script";
import { MemoriaViejaVsRecienteVideo } from "./videos/47-memoria-vieja-vs-reciente/MemoriaViejaVsRecienteVideo";
import { CoverFrame as Tech47MemoriaCoverFrame } from "./videos/47-memoria-vieja-vs-reciente/components/CoverFrame";
import { MEMORIA_VIEJA_CONFIG } from "./videos/47-memoria-vieja-vs-reciente/script";
import { MitoSieteVidasGatoVideo } from "./videos/48-mito-siete-vidas-gato/MitoSieteVidasGatoVideo";
import { CoverFrame as Tech48GatoCoverFrame } from "./videos/48-mito-siete-vidas-gato/components/CoverFrame";
import { GATO_VIDAS_CONFIG } from "./videos/48-mito-siete-vidas-gato/script";
import { AtentadoAmiaVideo } from "./videos/49-atentado-amia-1994/AtentadoAmiaVideo";
import { CoverFrame as Tech49CoverFrame } from "./videos/49-atentado-amia-1994/components/CoverFrame";
import { AMIA_CONFIG } from "./videos/49-atentado-amia-1994/script";
import { EmbajadaIsraelVideo } from "./videos/50-embajada-israel-1992/EmbajadaIsraelVideo";
import { CoverFrame as Tech50CoverFrame } from "./videos/50-embajada-israel-1992/components/CoverFrame";
import { EMBAJADA_CONFIG } from "./videos/50-embajada-israel-1992/script";
import { SirAlfredAeropuertoVideo } from "./videos/51-sir-alfred-aeropuerto/SirAlfredAeropuertoVideo";
import { CoverFrame as Tech51CoverFrame } from "./videos/51-sir-alfred-aeropuerto/components/CoverFrame";
import { SIR_ALFRED_CONFIG } from "./videos/51-sir-alfred-aeropuerto/script";
import { DbCooperVideo } from "./videos/52-db-cooper/DbCooperVideo";
import { CoverFrame as Tech52CoverFrame } from "./videos/52-db-cooper/components/CoverFrame";
import { DB_COOPER_CONFIG } from "./videos/52-db-cooper/script";
import { FrankAbagnaleVideo } from "./videos/53-frank-abagnale-jr/FrankAbagnaleVideo";
import { CoverFrame as Tech53CoverFrame } from "./videos/53-frank-abagnale-jr/components/CoverFrame";
import { FRANK_ABAGNALE_CONFIG } from "./videos/53-frank-abagnale-jr/script";
import { AtracoAmberesVideo } from "./videos/54-atraco-amberes-2003/AtracoAmberesVideo";
import { CoverFrame as Tech54CoverFrame } from "./videos/54-atraco-amberes-2003/components/CoverFrame";
import { ATRACO_AMBERES_CONFIG } from "./videos/54-atraco-amberes-2003/script";
import { FugaAltiplanoVideo } from "./videos/55-fuga-el-chapo-2015/FugaAltiplanoVideo";
import { CoverFrame as Tech55CoverFrame } from "./videos/55-fuga-el-chapo-2015/components/CoverFrame";
import { FUGA_ALTIPLANO_CONFIG } from "./videos/55-fuga-el-chapo-2015/script";
import { CamisetasMundialVideo } from "./videos/56-camisetas-mundial-86/CamisetasMundialVideo";
import { CoverFrame as Tech56CoverFrame } from "./videos/56-camisetas-mundial-86/components/CoverFrame";
import { CAMISETAS_MUNDIAL_CONFIG } from "./videos/56-camisetas-mundial-86/script";
import { RayosNoVanEnLineaRectaVideo } from "./videos/49-rayos-no-van-en-linea-recta/RayosNoVanEnLineaRectaVideo";
import { CoverFrame as Tech49RayosCoverFrame } from "./videos/49-rayos-no-van-en-linea-recta/components/CoverFrame";
import { RAYOS_CONFIG } from "./videos/49-rayos-no-van-en-linea-recta/script";
import { ComoFuncionaWD40TornilloVideo } from "./videos/50-como-funciona-wd40-tornillo/ComoFuncionaWD40TornilloVideo";
import { CoverFrame as Tech50WD40CoverFrame } from "./videos/50-como-funciona-wd40-tornillo/components/CoverFrame";
import { WD40_CONFIG } from "./videos/50-como-funciona-wd40-tornillo/script";
import { CerebroParadaColectivoVideo } from "./videos/51-cerebro-parada-colectivo/CerebroParadaColectivoVideo";
import { CoverFrame as Tech51CerebroCoverFrame } from "./videos/51-cerebro-parada-colectivo/components/CoverFrame";
import { COLECTIVO_CONFIG } from "./videos/51-cerebro-parada-colectivo/script";
import { ComoFuncionaDetectorMentirasVideo } from "./videos/52-como-funciona-detector-mentiras/ComoFuncionaDetectorMentirasVideo";
import { CoverFrame as Tech52PoligrafoCoverFrame } from "./videos/52-como-funciona-detector-mentiras/components/CoverFrame";
import { POLIGRAFO_CONFIG } from "./videos/52-como-funciona-detector-mentiras/script";
import { NoPodesDoblarPapel7VecesVideo } from "./videos/53-no-podes-doblar-papel-7-veces/NoPodesDoblarPapel7VecesVideo";
import { CoverFrame as Tech53PapelCoverFrame } from "./videos/53-no-podes-doblar-papel-7-veces/components/CoverFrame";
import { PAPEL_CONFIG } from "./videos/53-no-podes-doblar-papel-7-veces/script";
import { CableCargadorOriginalVsGenericoVideo } from "./videos/54-cable-cargador-original-vs-generico/CableCargadorOriginalVsGenericoVideo";
import { CoverFrame as Tech54CableCoverFrame } from "./videos/54-cable-cargador-original-vs-generico/components/CoverFrame";
import { CABLE_CONFIG } from "./videos/54-cable-cargador-original-vs-generico/script";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Tech54CableCargadorOriginalVsGenerico"
        component={CableCargadorOriginalVsGenericoVideo}
        durationInFrames={
          CABLE_CONFIG.totalFrames + CABLE_CONFIG.defaultCoverFrames
        }
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
        defaultProps={{ coverFrames: CABLE_CONFIG.defaultCoverFrames }}
      />
      <Still
        id="Tech54CableCover"
        component={Tech54CableCoverFrame}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech53NoPodesDoblarPapel7Veces"
        component={NoPodesDoblarPapel7VecesVideo}
        durationInFrames={
          PAPEL_CONFIG.totalFrames + PAPEL_CONFIG.defaultCoverFrames
        }
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
        defaultProps={{ coverFrames: PAPEL_CONFIG.defaultCoverFrames }}
      />
      <Still
        id="Tech53PapelCover"
        component={Tech53PapelCoverFrame}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech52ComoFuncionaDetectorMentiras"
        component={ComoFuncionaDetectorMentirasVideo}
        durationInFrames={
          POLIGRAFO_CONFIG.totalFrames + POLIGRAFO_CONFIG.defaultCoverFrames
        }
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
        defaultProps={{ coverFrames: POLIGRAFO_CONFIG.defaultCoverFrames }}
      />
      <Still
        id="Tech52PoligrafoCover"
        component={Tech52PoligrafoCoverFrame}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech51CerebroParadaColectivo"
        component={CerebroParadaColectivoVideo}
        durationInFrames={
          COLECTIVO_CONFIG.totalFrames + COLECTIVO_CONFIG.defaultCoverFrames
        }
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
        defaultProps={{ coverFrames: COLECTIVO_CONFIG.defaultCoverFrames }}
      />
      <Still
        id="Tech51CerebroCover"
        component={Tech51CerebroCoverFrame}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech50ComoFuncionaWD40Tornillo"
        component={ComoFuncionaWD40TornilloVideo}
        durationInFrames={WD40_CONFIG.totalFrames + WD40_CONFIG.defaultCoverFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
        defaultProps={{ coverFrames: WD40_CONFIG.defaultCoverFrames }}
      />
      <Still
        id="Tech50WD40Cover"
        component={Tech50WD40CoverFrame}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech49RayosNoVanEnLineaRecta"
        component={RayosNoVanEnLineaRectaVideo}
        durationInFrames={RAYOS_CONFIG.totalFrames + RAYOS_CONFIG.defaultCoverFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
        defaultProps={{ coverFrames: RAYOS_CONFIG.defaultCoverFrames }}
      />
      <Still
        id="Tech49RayosCover"
        component={Tech49RayosCoverFrame}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech56CamisetasMundial86"
        component={CamisetasMundialVideo}
        durationInFrames={CAMISETAS_MUNDIAL_CONFIG.totalFrames + CAMISETAS_MUNDIAL_CONFIG.defaultCoverFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
        defaultProps={{ coverFrames: CAMISETAS_MUNDIAL_CONFIG.defaultCoverFrames }}
      />
      <Still
        id="Tech56Cover"
        component={Tech56CoverFrame}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech55FugaAltiplano2015"
        component={FugaAltiplanoVideo}
        durationInFrames={FUGA_ALTIPLANO_CONFIG.totalFrames + FUGA_ALTIPLANO_CONFIG.defaultCoverFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
        defaultProps={{ coverFrames: FUGA_ALTIPLANO_CONFIG.defaultCoverFrames }}
      />
      <Still
        id="Tech55Cover"
        component={Tech55CoverFrame}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech54AtracoAmberes2003"
        component={AtracoAmberesVideo}
        durationInFrames={ATRACO_AMBERES_CONFIG.totalFrames + ATRACO_AMBERES_CONFIG.defaultCoverFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
        defaultProps={{ coverFrames: ATRACO_AMBERES_CONFIG.defaultCoverFrames }}
      />
      <Still
        id="Tech54Cover"
        component={Tech54CoverFrame}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech53FrankAbagnaleJr"
        component={FrankAbagnaleVideo}
        durationInFrames={FRANK_ABAGNALE_CONFIG.totalFrames + FRANK_ABAGNALE_CONFIG.defaultCoverFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
        defaultProps={{ coverFrames: FRANK_ABAGNALE_CONFIG.defaultCoverFrames }}
      />
      <Still
        id="Tech53Cover"
        component={Tech53CoverFrame}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech52DbCooper"
        component={DbCooperVideo}
        durationInFrames={DB_COOPER_CONFIG.totalFrames + DB_COOPER_CONFIG.defaultCoverFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
        defaultProps={{ coverFrames: DB_COOPER_CONFIG.defaultCoverFrames }}
      />
      <Still
        id="Tech52Cover"
        component={Tech52CoverFrame}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech51SirAlfredAeropuerto"
        component={SirAlfredAeropuertoVideo}
        durationInFrames={SIR_ALFRED_CONFIG.totalFrames + SIR_ALFRED_CONFIG.defaultCoverFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
        defaultProps={{ coverFrames: SIR_ALFRED_CONFIG.defaultCoverFrames }}
      />
      <Still
        id="Tech51Cover"
        component={Tech51CoverFrame}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech50EmbajadaIsrael1992"
        component={EmbajadaIsraelVideo}
        durationInFrames={EMBAJADA_CONFIG.totalFrames + EMBAJADA_CONFIG.defaultCoverFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
        defaultProps={{ coverFrames: EMBAJADA_CONFIG.defaultCoverFrames }}
      />
      <Still
        id="Tech50Cover"
        component={Tech50CoverFrame}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech49AtentadoAmia1994"
        component={AtentadoAmiaVideo}
        durationInFrames={AMIA_CONFIG.totalFrames + AMIA_CONFIG.defaultCoverFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
        defaultProps={{ coverFrames: AMIA_CONFIG.defaultCoverFrames }}
      />
      <Still
        id="Tech49Cover"
        component={Tech49CoverFrame}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech48MitoSieteVidasGato"
        component={MitoSieteVidasGatoVideo}
        durationInFrames={GATO_VIDAS_CONFIG.totalFrames + GATO_VIDAS_CONFIG.defaultCoverFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
        defaultProps={{ coverFrames: GATO_VIDAS_CONFIG.defaultCoverFrames }}
      />
      <Still
        id="Tech48GatoCover"
        component={Tech48GatoCoverFrame}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech47MemoriaViejaVsReciente"
        component={MemoriaViejaVsRecienteVideo}
        durationInFrames={MEMORIA_VIEJA_CONFIG.totalFrames + MEMORIA_VIEJA_CONFIG.defaultCoverFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
        defaultProps={{ coverFrames: MEMORIA_VIEJA_CONFIG.defaultCoverFrames }}
      />
      <Still
        id="Tech47MemoriaCover"
        component={Tech47MemoriaCoverFrame}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech48FotoCabezasPinamar"
        component={FotoCabezasPinamarVideo}
        durationInFrames={CABEZAS_CONFIG.totalFrames + CABEZAS_CONFIG.defaultCoverFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
        defaultProps={{ coverFrames: CABEZAS_CONFIG.defaultCoverFrames }}
      />
      <Still
        id="Tech48Cover"
        component={Tech48CoverFrame}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech47SubmarinosMarDelPlata"
        component={SubmarinosMarDelPlataVideo}
        durationInFrames={SUBMARINOS_CONFIG.totalFrames + SUBMARINOS_CONFIG.defaultCoverFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
        defaultProps={{ coverFrames: SUBMARINOS_CONFIG.defaultCoverFrames }}
      />
      <Still
        id="Tech47Cover"
        component={Tech47CoverFrame}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech46EichmannSanFernando"
        component={EichmannSanFernandoVideo}
        durationInFrames={EICHMANN_CONFIG.totalFrames + EICHMANN_CONFIG.defaultCoverFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
        defaultProps={{ coverFrames: EICHMANN_CONFIG.defaultCoverFrames }}
      />
      <Still
        id="Tech46Cover"
        component={Tech46CoverFrame}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech45CincoPresidentesOnceDias"
        component={CincoPresidentesOnceDiasVideo}
        durationInFrames={CINCO_PRESIDENTES_CONFIG.totalFrames + CINCO_PRESIDENTES_CONFIG.defaultCoverFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
        defaultProps={{ coverFrames: CINCO_PRESIDENTES_CONFIG.defaultCoverFrames }}
      />
      <Still
        id="Tech45Cover"
        component={Tech45CoverFrame}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech44ArbolesSinSenales"
        component={ArbolesSinSenalesVideo}
        durationInFrames={ARBOLES_SENALES_CONFIG.totalFrames + ARBOLES_SENALES_CONFIG.defaultCoverFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
        defaultProps={{ coverFrames: ARBOLES_SENALES_CONFIG.defaultCoverFrames }}
      />
      <Still
        id="Tech44Cover"
        component={Tech44CoverFrame}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech43TodosLosHumanosSaltan"
        component={TodosLosHumanosSaltanVideo}
        durationInFrames={HUMANOS_SALTAN_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech42EspasmosAlDormir"
        component={EspasmosAlDormirVideo}
        durationInFrames={ESPASMOS_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech41SonasQueTeCaesSalto"
        component={SonasQueTeCaesSaltoVideo}
        durationInFrames={SONAS_CAES_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech40InternetCortadoUnDia"
        component={InternetCortadoUnDiaVideo}
        durationInFrames={INTERNET_CORTADO_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech39TreguaNavidadP2"
        component={TreguaNavidadP2Video}
        durationInFrames={TREGUA_P2_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech38TreguaNavidadP1"
        component={TreguaNavidadP1Video}
        durationInFrames={TREGUA_P1_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech37PorQueNavidadEsRoja"
        component={PorQueNavidadEsRojaVideo}
        durationInFrames={NAVIDAD_ROJA_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech36ColoresFuegosArtificiales"
        component={ColoresFuegosArtificialesVideo}
        durationInFrames={FUEGOS_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech35PuntadaCostadoCorrer"
        component={PuntadaCostadoCorrerVideo}
        durationInFrames={PUNTADA_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech34MosquitosPicanAAlgunos"
        component={MosquitosPicanAAlgunosVideo}
        durationInFrames={MOSQUITOS_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech33PiernaDormidaHormigueo"
        component={PiernaDormidaHormigueoVideo}
        durationInFrames={PIERNA_DORMIDA_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech32MateLavadoAguaHervida"
        component={MateLavadoAguaHervidaVideo}
        durationInFrames={MATE_LAVADO_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech31TildeAzulWhatsapp"
        component={TildeAzulWhatsappVideo}
        durationInFrames={TILDE_AZUL_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech30AvionesCurvaMapa"
        component={AvionesCurvaMapaVideo}
        durationInFrames={AVIONES_CURVA_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech29ElCelularNosEscucha"
        component={ElCelularNosEscuchaVideo}
        durationInFrames={CELULAR_ESCUCHA_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech28PieDibujarUn6"
        component={PieDibujarUn6Video}
        durationInFrames={PIE_SEIS_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech27DolorHuesosLluvia"
        component={DolorHuesosLluviaVideo}
        durationInFrames={HUESOS_LLUVIA_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech26AireAcondicionadoPaletas"
        component={AireAcondicionadoPaletasVideo}
        durationInFrames={AIRE_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech25EmpachoTirarCuerito"
        component={EmpachoTirarCueritoVideo}
        durationInFrames={EMPACHO_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech24CtrlAltSupr"
        component={CtrlAltSuprVideo}
        durationInFrames={CTRL_ALT_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech23AzufreGolpeDeAire"
        component={AzufreGolpeDeAireVideo}
        durationInFrames={AZUFRE_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech22PrimeraWebcamCafetera"
        component={PrimeraWebcamCafeteraVideo}
        durationInFrames={PRIMERA_WEBCAM_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech21PrimeraWebEnLinea"
        component={PrimeraWebEnLineaVideo}
        durationInFrames={PRIMERA_WEB_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech20DiscoDuro5mb"
        component={DiscoDuro5mbVideo}
        durationInFrames={DISCO_DURO_5MB_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech19PrimerBugLiteral"
        component={PrimerBugLiteralVideo}
        durationInFrames={PRIMER_BUG_LITERAL_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech18MicroondasCalor"
        component={MicroondasCalorVideo}
        durationInFrames={MICROONDAS_CALOR_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech17VecinoRobaWifi"
        component={VecinoRobaWifiVideo}
        durationInFrames={VECINO_ROBA_WIFI_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech16DisyuntorCorteLuz"
        component={DisyuntorCorteLuzVideo}
        durationInFrames={DISYUNTOR_CORTE_LUZ_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech15ComoFuncionaNfc"
        component={ComoFuncionaNfcVideo}
        durationInFrames={COMO_FUNCIONA_NFC_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech14TocadiscosVinilo"
        component={TocadiscosViniloVideo}
        durationInFrames={TOCADISCOS_VINILO_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech13AlarmaRopaTienda"
        component={AlarmaRopaTiendaVideo}
        durationInFrames={ALARMA_ROPA_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech12RayasFilmarPantalla"
        component={RayasFilmarPantallaVideo}
        durationInFrames={RAYAS_PANTALLA_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech11CajeroBilleteFalso"
        component={CajeroBilleteFalsoVideo}
        durationInFrames={CAJERO_BILLETE_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech10ShazamCanciones"
        component={ShazamCancionesVideo}
        durationInFrames={SHAZAM_CANCIONES_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech09CamaraTermica"
        component={CamaraTermicaVideo}
        durationInFrames={CAMARA_TERMICA_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech08AirtagRastreador"
        component={AirtagRastreadorVideo}
        durationInFrames={AIRTAG_RASTREADOR_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech07CorrectorTeclado"
        component={CorrectorTecladoVideo}
        durationInFrames={CORRECTOR_TECLADO_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech06TraficoMaps"
        component={TraficoMapsVideo}
        durationInFrames={TRAFICO_MAPS_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech05RelojPulsaciones"
        component={RelojPulsacionesVideo}
        durationInFrames={PULSE_WATCH_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech04CancelacionRuido"
        component={CancelacionRuidoVideo}
        durationInFrames={ANC_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech03GpsSinInternet"
        component={GpsSinInternetVideo}
        durationInFrames={GPS_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech02BorrarArchivo"
        component={BorrarArchivoVideo}
        durationInFrames={BORRAR_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="Tech01FaceID"
        component={FaceIDVideo}
        durationInFrames={FACE_ID_CONFIG.totalFrames}
        fps={BLUEPRINT_VIDEO.fps}
        width={BLUEPRINT_VIDEO.width}
        height={BLUEPRINT_VIDEO.height}
      />
      <Composition
        id="TechCuriosidadesShort"
        component={TechCuriosidadesShort}
        durationInFrames={getTotalScriptFrames()}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
    </>
  );
};
