export function verificarIdadeComParametros(idadeUsuario,idadePermitida) {
    if (idadeUsuario >= idadePermitida) {
        return console.log("Ele pode entrar");
    } else if ( idadeUsuario <= 0) {
        return console.log("Insira uma idade válida");
    } else {
        return console.log("Não pode entrar");
    }
}