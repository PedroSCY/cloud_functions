import ItemNavegacao from "@/components/template/ItemNavegacao";

export default function (props: any) {
    return (
        <div className="flex flex-col items-center justify-center">
            {props.children}
            <ItemNavegacao url="/" texto="Voltar" pequeno cor="red" />
        </div>
    );
}
