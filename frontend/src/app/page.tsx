import ItemNavegacao from "@/components/template/ItemNavegacao";

export default function Home() {
    return (
        <div className="flex flex-col">
            <ItemNavegacao texto="API" url="/api" cor="sky" />
            <ItemNavegacao texto="Triggers Autenticação" url="/autenticacao" cor="lime" />
            <ItemNavegacao texto="Triggers Firestore" url="/firestore" cor="amber" />
            <ItemNavegacao texto="Pub/Sub" url="/pubsub" cor="rose" />
            <ItemNavegacao texto="Funções Callable" url="/callable" cor="violet" />
        </div>
    );
}
