interface UsuarioLogadoProps {
    usuario: any;
}

export default function (props: UsuarioLogadoProps) {
    return (
        <div className="text-md rounded-md font-semibold text-center bg-indigo-600 p-4 text-white">
            Usuário Logado: {props.usuario?.email}
        </div>
    );
}
