interface ButtonProps {
    texto: string;
    onClick?: () => void;
    className?: string;
}

export default function (props: ButtonProps) {
    return (
        <button
            className={`w-full  rounded-md px-3 py-1.5 
            text-sm font-semibold leading-6 text-white shadow-sm  
            bg-indigo-600 hover:bg-indigo-500 ${props.className}`}
            onClick={props.onClick}
        >
            {props.texto}
        </button>
    );
}
