import Link from "next/link";

interface ItemNavegacaoProps {
    url: string;
    texto: string;
    cor?: string;
    pequeno?: boolean;
}

export default function (props: ItemNavegacaoProps) {
    const cor = props.cor ?? "indigo";
    const classesTamanho = props.pequeno ? " px-8 py-4 m-3 text-lg" : " w-full px-6 py-8 m-4 text-2xl";
    return (
        <Link
            href={props.url}
            className={`
            rounded-md text-center font-semibold leading-6 
            text-white shadow-sm bg-${cor}-500 hover:bg-${cor}-400
            ${classesTamanho} 
    `}
        >
            {props.texto}
        </Link>
    );
}
