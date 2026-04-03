import { pegarEventos } from "@/firebase/api";
import BotaoComResposta from "../template/BotaoComResposta";

export default function () {
    return <BotaoComResposta texto="Pegar" titulo="Pegar Eventos" onClick={pegarEventos} tipoComponente="Evento" />;
}
