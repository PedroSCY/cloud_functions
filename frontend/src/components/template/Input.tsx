interface InputProps {
    tipo: string;
    label: string;
    valor: string;
    setValor: (novoValor: any) => void;
    onBlur?: () => void
}

export default function (props: InputProps) {
    return (
        <div className="w-full my-2">
            <label htmlFor={props.label} className="block text-sm font-medium leading-6 text-gray-900">
                {props.label}
            </label>
            <input
                name={props.label}
                type={props.tipo}
                className="break-all block w-full mt-2 px-2 rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                value={props.valor}
                onChange={(e) => props.setValor(e.target.value)}
                onBlur={props.onBlur}
            />
        </div>
    );
}
