import logo from './logo.svg';
import './App.css';
import Greeting from './components/pure/greeting'; //Se importa del componente .JSX
import GreetingF from './components/pure/greetingF';

//Componente de tipo funcion
function App() {
  //Se devuelve un elemento div de html
  //IMPORTAMTE: Los componentes devuelven un unico elemento. (Ejemplo: Un solo div)
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
          {/* Componente propio Greeting.jsx */}
          {/* Se le pasa la propiedad name = "Baruc" */}
          {/*Es un componente de tipo clase*/}
          {/*<Greeting name="Baruc"></Greeting>*/}

          
          {/*Es un componente de tipo función */}
          <GreetingF name="Baruc" ></GreetingF>
      </header>
    </div>
  );
}

export default App;
