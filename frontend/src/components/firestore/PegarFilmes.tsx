import { pegarFilmes } from "@/firebase/firestore";
import BotaoComResposta from "../template/BotaoComResposta";

export default function () {
    return <BotaoComResposta texto="Pegar" titulo="Pegar Filmes" tipoComponente="Filme"  onClick={async ()=> await pegarFilmes()}/>;
}
