import { Filme } from "@/types";

export default function CardFilme(props: { filme: Filme }) {
    const evento = props.filme;

      const renderEstrelas = (estrelas: number) => {
        const estrelasArredondado = Math.round(estrelas);
        const totalEstrelas = 5;
        const estrelasCheias = '★'.repeat(estrelasArredondado); 
        const estrelasVazias = '☆'.repeat(totalEstrelas - estrelasArredondado); 
        return estrelasCheias + estrelasVazias;
    };

    return (
        <div className="p-2 flex flex-1 flex-col border rounded-lg">
          {evento.qtdeAvaliacoes && (
            <p className="flex flex-1 text-[0.5rem] justify-end">
                Avaliações: {evento.qtdeAvaliacoes}
            </p>
          )}
            <p className="flex flex-1 text-md font-black justify-center">
                {evento.titulo}
            </p>
            <p className="flex flex-1 justify-center text-xs">
                ID: {evento.id}
            </p>
          {evento.qtdeAvaliacoes != null && (
             <p className="flex flex-1 justify-center text-yellow-500 text-2xl">
                    {evento.qtdeAvaliacoes ? renderEstrelas(evento.estrelas?? 0) : ""}
                </p>
          )}
        </div>
    );
}