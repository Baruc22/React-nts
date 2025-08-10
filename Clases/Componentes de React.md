1. Hacer una carpeta dentro de <code style="color: #0ad1b8">src</code> que se llame <code style="color: #0ad1b8">components</code>.
2. Dentro de <code style="color: #0ad1b8">components</code> crear una carpeta que se llame <code style="color: #0ad1b8">pure</code> (para componentes puros).
3. Dentro de <code style="color: #0ad1b8">pure</code> crear un archivo <code style="color: #0ad1b8">greetin.jsx</code> (componente React).
4. Para pintar el componente:
	1. Ir a <code style="color: #0ad1b8">App.js</code>.
5. Sustituir el contenido de la etiqueta <code style="color: #0ad1b8">p</code> (párrafo) de **"hola mundo"** por el componente <code style="color: #0ad1b8">greetin.jsx</code>.

``` html
{/* Componente propio Greeting.jsx */}
<Greeting></Greeting>
```

6. Crear un constructor en el componente <code style="color: #0ad1b8"> Greeting </code>

``` js
class Greeting extends Component {

	constructor(props){
		super(props);
		
		this.state = {
			age : 29 		
		}
	}

	render() {
	
		return(		
			<div>			
				<h1>
					!HOLA {this.props.name}¡
				</h1>
				<h2>				
					Tu edad es de: {this.state.age}				
				</h2>
			</div>
		);
	}
}

```

7. El archivo <code style="color: #0ad1b8">App.js</code> queda de la siguiente manera

``` js
function App() {

//Se devuelve un elemento div de html
//IMPORTAMTE: Los componentes devuelven un unico elemento. (Ejemplo: Un solo div)

	return (	
		<div className="App">	
			<header className="App-header">		
				<img src={logo} className="App-logo" alt="logo" />		
				{/* Componente propio Greeting.jsx */}		
				{/* Se le pasa la propiedad name igual a "Baruc" */}		
				<Greeting name="Baruc"></Greeting>		
			</header>	
		</div>	
	);
}

```

8. Al componente <code style="color: #0ad1b8">Greeting</code> del archivo <code style="color: #0ad1b8">greeting.jsx</code> se agrega el método *birthday* y se definen las <code style="color: #0ad1b8">propTypes</code>.

``` js
birthday = () => {

//Se actualizara el estado actual.
//Se recibe el estado previo con prevState

	this.setState((prevState) => (	
		{		
			age: prevState.age + 1 //Se suma 1 al estado anterior y		
		}	
	))
}
```

``` js
Greeting.propTypes = {  
	name:PropTypes.string, /*Name sera de tipo string */  
};
```

> [!INFO]
> En el minuto **47:00** se hace una explicación general de lo que se lleva hasta este punto.

9. Crear un componente de tipo función en la carpeta <code style="color: #0ad1b8">pure</code> llamado <code style="color: #0ad1b8">GreetingF.jsx</code>.

> [!SUCCESS]
> Ver archivos completos.
> Componente [Greeting.](scripts/Clase_1_y_2/greeting.jsx)
> Archivo [App.js](scripts/Clase_1_y_2/App.js)
> Componente [GreetingF](scripts/Clase_1_y_2/GreetingF.jsx)

> [!INFO]
>  Conceptos generales: [[Clase 1 y 2]]

