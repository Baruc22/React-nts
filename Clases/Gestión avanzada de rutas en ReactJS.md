____
1. En el uso del <code style="color: #0ad1b8">useEffect</code> si ponemos los corchetes después de la función anónima. <code style="color: #0ad1b8">useEffect</code> se ejecutara en cualquier cambio en el estado del componente.
``` js
useEffect(() => {
	logged = localStorage.getItem('credentials');
	console.log('User Logged?',logged);
},[]);
```
1. Pasar parámetros entre rutas.
```js
const TaskDetailPageWrapper = ({tasks}) => {
	const {id} = useParams();	
	const task = tasks.find(t => t.id === parseInt(id,10));	
	return (<TaskDetailPage task={task}/>)
}

<Route
	path='/task/:id'	
	element={ <TaskDetailPageWrapper tasks={taskList}/> }
/>
```

> [!INFO]
>  Conceptos generales: [[Clase 17]]