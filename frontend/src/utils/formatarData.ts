interface dataFirebase {
    _seconds: number;
    _nanoseconds: number;
}

export function formatarData(ts: dataFirebase): string {
    const data = new Date(ts._seconds * 1000 + ts._nanoseconds / 1_000_000);
    return data.toLocaleDateString("pt-BR");
}

export function formatarDataInput(ts: dataFirebase): string {
    const data = new Date(ts._seconds * 1000 + ts._nanoseconds / 1_000_000);

    const ano = data.getFullYear();
    const mes = String(data.getMonth() + 1).padStart(2, "0");
    const dia = String(data.getDate()).padStart(2, "0");

    return `${ano}-${mes}-${dia}`;
}
