___
1. Se realizan las acciones para las tareas (*Eliminar*, *Cambio de estado*, *Agregar*).
2. Es de buena práctica definir los <code style="color: #0ad1b8">propTypes</code> de los componentes.

>[!IMPORT]
>Es importante recordar que cuando se quiere ejecutar funciones en elementos HTML al hacer click, las funciones se tienen que poner en el evento <code style="color: #0ad1b8">onClick</code> como funciones anónimas y no de forma directa.
```html
<buttom onClick={ () => complete(task) } ></buttom>
```

3. Es importante entender que los estados dentro de los componentes son inmutables, por lo que no se pueden modificar directamente, por ejemplo, una lista que representa el estado de un componente, no se pude modificar directamente. Para hacerlo hay que seguir la estrategia de respaldar la lista en una nueva como una lista temporal y modificar esa nueva lista, para que posteriormente se le asigne o se aplique la función <code style="color: #0ad1b8">set...</code> para actualizar el estado del componente con la nueva lista temporal o modificada.
4. El <code style="color: #0ad1b8">hook</code> de <code style="color: #0ad1b8">useRef</code> se ocupa para crear los formularios porque permite capturar la información de las entradas o campos en variables.
```js
const nameRef = useRef('');
```

> [!INFO]
>  Conceptos generales: [[Clase 9]]
