"use client";
import Notificacao from "@/components/pubsub/Notificacao";
import Pedido from "@/components/pubsub/Pedido";

export default function () {
    return (
        <div className="flex gap-4">
            <Notificacao /> <Pedido />
        </div>
    );
}
