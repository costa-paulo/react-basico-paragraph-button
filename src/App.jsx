
import Paragraph from "./components/paragraph"
import Button from "./components/button"

function App() {
  return (
    <>
      <Paragraph
        cor="blue"
        transform="uppercase"
        text="texto colorido e maiúsculo" />

      <Button 
        label="Baixar CV"/>
    </>
  )
}

export default App