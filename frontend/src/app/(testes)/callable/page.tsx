"use client";
import MudarEmail from "@/components/callable/MudarEmail";
import Post from "@/components/callable/Post";

export default function () {
    return (
        <div className="flex gap-4">
            <Post /> <MudarEmail />
        </div>
    );
}
