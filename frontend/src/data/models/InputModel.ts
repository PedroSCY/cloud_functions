export default interface InputModel {
    tipo: string;
    label: string;
    valor: any;
    setValor: (novoValor: any) => void;
    onBlur?: () => void;
}