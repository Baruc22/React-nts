_____

Se debe utilizar alguna herramienta para gestionar las rutas. En <code style="color: #0ad1b8">react</code> se utiliza la librería con un conjunto de componentes llamada <code style="color: #0ad1b8">react-router-dom</code>.

1. Instalar <code style="color: #0ad1b8">react-router-dom</code> (página de `npm` oficial y buscar la librería)
```bash
npm install react-router-dom --save
```
2. Hacer una copia del archivo <code style="color: #0ad1b8">App.js</code> y nombrar a esa copia como <code style="color: #0ad1b8">AppRoutingOne.js</code> para hacer los ejemplos.
3. Al componente <code style="color: #0ad1b8">App()</code> se le hace un <code style="color: #0ad1b8">"rename simbol"</code> (*Cambiar el nombre del símbolo*) esto se hace poniendo el cursor en el nombre y con click derecho seleccionar la opción antes mencionada. Con este cambio se respeta el nuevo nombre en todo donde se este utilizando ese componente.
4. Quitar todo y dejar únicamente la función del componente.
```js
function AppRoutingOne() {
	return (
		<div className="App">	
		</div>	
	);
}
export default AppRoutingOne;
```
5. Importar componentes de <code style="color: #0ad1b8">react-router-dom</code>.
``` js
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom'
```
6. Cuando se crea un componente <code style="color: #0ad1b8">Router</code> se definen un conjunto de rutas.
7. Las rutas dentro del componente <code style="color: #0ad1b8">Router</code> es importante ya que se van buscando de arriba a bajo y donde encuentra coincidencia accede a esa ruta.
``` js
function AppRoutingOne() {

	return (
		<Router>
			<Routes>
				<Route exact path='/' Component={HomePage} />
				<Route Component={NotFoundPage} />
			</Routes>	
		</Router>
	);
	
}
```
8. Uso del componente <code style="color: #0ad1b8">Link</code>. 
9. Uso de <code style="color: #0ad1b8">Hooks</code> como <code style="color: #0ad1b8">useLocation</code>, <code style="color: #0ad1b8">useNavigate</code>, <code style="color: #0ad1b8">useParams</code>.
	1. <code style="color: #0ad1b8">useLocation</code> nos da la ruta en la que estamos situados actualmente.


> [!INFO]
>  Conceptos generales: [[Clase 16]]