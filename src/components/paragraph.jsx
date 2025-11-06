const Paragraph = ({ cor, transform, text }) => {
    return (
        <p style={{ color: cor, textTransform: transform }}>
            {text}
        </p>
    )
}

export default Paragraph