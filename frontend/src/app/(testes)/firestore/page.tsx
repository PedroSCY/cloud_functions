"use client";
import CriarFilme from "@/components/firestore/CriarFilme";
import AvaliarFilme from "@/components/firestore/AvaliarFilme";
import PegarFilmes from "@/components/firestore/PegarFilmes";

export default function () {
    return (
        <div className="flex gap-4">
            <CriarFilme /> <AvaliarFilme /> <PegarFilmes />
        </div>
    );
}
