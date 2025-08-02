import ProdutoList from "./components/ProdutoList";
import {Container, Title,Subtitle } from "./styles/StyledApp";

function App() {
  return (
    <Container>
      <Title> Loja Virtual</Title>
      <Subtitle>Confira nossos prodtuos em promoção</Subtitle>
      <ProdutoList/>
    </Container>

  );
}

export default App;
