___

1. Por defecto el evento <code style="color: #0ad1b8">onSubmit</code> de un formulario hace un <code style="color: #0ad1b8">POST</code> a una ruta concreta, lo que provoca que la página se recargue. Por eso es importante utilizar la siguiente propiedad del evento para evitar esa recarga de la página y poder gestionar cualquier otra acción.
```js
e.preventDefault()
```
Ejemplo:
``` js
//Función que se ejecuta con el evento onSubmit
function addTask(e){
	e.preventDefault() //Evita que la página se recargue
	const newTask = new Task(
		nameRef.current.value,
		descriptionRef.current.value,
		false,
		levelRef.current.value
	);
	add(newTask);  
}
```

2. [FORMIK](https://formik.org/docs/overview): permite crear formularios a partir de un componte llamado <code style="color: #0ad1b8">Formik</code> el cual añade una serie de funcionalidades  (<code style="color: #0ad1b8">props</code>) a nuestros formularios. Se puede visitar la documentación de esta librería para conocer más.
3. [YUP](https://www.npmjs.com/package/yup): es básicamente un constructor de esquemas para validación.
4. Los <code style="color: #0ad1b8">valores</code> que recibe la función que se ejecuta con el evento <code style="color: #0ad1b8">onSubmit</code>, son los que recibe por defecto del formulario por lo tanto el formulario se trata como un objeto que va a tener valores. 
```js
//Evento onSubmit en el componente Formik
onSubmit={async (values) => {
	await new Promise((r) => setTimeout(r, 500));
	alert(JSON.stringify(values, null, 2));
}}
```
5. <code style="color: #0ad1b8">Field</code> sirve para definir un cambo del formulario en el componente <code style="color: #0ad1b8">Formik</code>.
```html
<label htmlFor="email">Email</label>
<Field id="email" type="email" name="email" placeholder="example@emial.com" />
```
7. <code style="color: #0ad1b8">Yup</code> permite definir esquemas que que ayudan a obligar que los campos del formulario contenga la información correcta, es decir, si se trata de una contraseña, el campo debe tener una contraseña o si se trata de un correo, el campo debe tener un correo.
8. Con <code style="color: #0ad1b8">.shape</code> en <code style="color: #0ad1b8">Yup</code> al crear un objeto nos permite crear la estructura del objeto que se pretende definir para el formulario.
```js
//Hacer un esquema de validación para la información del formulario
const loginSchema = Yup.object().shape(
	{
		//Tipo de dato:string() | Validacion:email() | Campo requerido
		email: Yup.string().email('Invalid email format').required('Email is required'),
		//Tipo de dato:string() | Campo requerido
		password: Yup.string().required('Password is required')
	}
);
```
8. <code style="color: #0ad1b8">props</code> de <code style="color: #0ad1b8">Formik</code>:
	1. <code style="color: #0ad1b8">values</code>: obtener los valores del formulario en cualquier momento.
	2. <code style="color: #0ad1b8">touched</code>: para saber si el usuario ha tocado o interactuado con uno de los campos.
	3. <code style="color: #0ad1b8">errors</code>: para detectar si hay algún error en uno de los campos o en general dentro del formulario.
	4. <code style="color: #0ad1b8">isSubmitting</code>: nos dice si se ha terminado de enviar o no.
	5. <code style="color: #0ad1b8">handleChange</code>: cuando hay un cambio en alguno de los campos
	6. <code style="color: #0ad1b8">handleBlur</code>: cuando ha habido un cambio de foco.
Todo lo anterior son campos que nos permiten obtener las propiedades que tiene <code style="color: #0ad1b8">Formik</code> y trabajar con ellas.
9. <code style="color: #0ad1b8">LocalStorage</code>: persiste (se guarda) siempre en el navegador.
10. <code style="color: #0ad1b8">SesionStorage</code>: Persiste (se guarda) durante la sesion del navegador.