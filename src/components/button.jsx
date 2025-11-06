
const alertLabel = (label) => {
    window.alert(`A label deste botão é: ${label}`)
}

const Button = ({label}) => {

    return <button onClick={() => alertLabel(label)}>{label}</button>
}

export default Button