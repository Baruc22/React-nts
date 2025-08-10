1. <code style="color: #0ad1b8">Hooks</code> son funciones que simplifican o especifican mecanismos para trabajar con componentes funcionales.
2. <code style="color: #0ad1b8">useState</code> se pueden meter tanto un valor primitivo como un objeto.
3. <code style="color: #0ad1b8">useEffect</code> controlar cambios en la vista. 
4. <code style="color: #0ad1b8">useRef</code> identificar valores, elementos, referencia elementos dentro de la vista.
5. <code style="color: #0ad1b8">useContext</code> permite crear un ==contexto== desde un componente padre o contenedor que ponga a disposición de los componentes de niveles inferiores o hijos los datos que se manejan en el padre. Esto ayuda a no tener que manejar <code style="color: #0ad1b8">props</code> ya que los datos se propagan desde el padre hacia todos los hijos, de esta forma, cualquier actualización en los datos dentro del padre provocara una actualización inmediata en los componentes hijos.
6. <code style="color: #0ad1b8">props.children</code> toma todos los elementos que estén entre la etiqueta de apertura y la etiqueta de cierre para pintarlos en el componente.

```html
<Ejemplo4 nombre='Baruc'>

{/*Todo lo que hay aquí, es tratado como props.children 
en cualquier componente */}
	<h3>	
		Contenido del props.children 1	
	</h3>
	
	<h3>	
		Contenido del props.children 2
	</h3>
	
</Ejemplo4>
```

Por ejemplo se tiene el componente llamado <code style="color: #0ad1b8">Ejemplo4</code> que dentro de sus etiquetas de apertura y cierre tiene elementos <code style="color: #0ad1b8">h3</code> los cuales se pueden recuperar mediante <code style="color: #0ad1b8">props.children</code> y pintarlas en el componente.

```js
import React from 'react';

const Ejemplo4 = (props) => {

	return (
	
		<div>		
			<h1>**** Ejemplo de CHILDREN PROPS ****</h1>
			
			<h2>			
				Nombre: {props.nombre}			
			</h2>
				
			{/*props.children pintara por defecto aquello que se encuentre entre las etiquetas de apertura y cierre de este componente desde el componente de orden superior */}		
			{props.children}
			
		</div>
	
	);
}  

export default Ejemplo4;
```
