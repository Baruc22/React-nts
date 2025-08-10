______

 Instrucciones de validación dentro del esquema de <code style="color: #0ad1b8">Yup</code>.
 
1. <code style="color: #0ad1b8">required</code>:
2. <code style="color: #0ad1b8">email</code>:
3. <code style="color: #0ad1b8">string</code>:
4. <code style="color: #0ad1b8">when</code>: se utiliza desarrollar una serie de condiciones que ayuden a validar un campo, por ejemplo, el campo de confirmación de una contraseña, como se muestra abajo.

La confirmación va ser un campo de texto que debe ser igual a la contraseña para ello esperamos a que haya algo en la contraseña, es decir que tenga un valor o que su longitud sea mayor que cero y cuando eso ocurra (en el <code style="color: #0ad1b8">then</code>) lo que hacemos es verificar que el valor de <code style="color: #0ad1b8">confirm</code> sea uno de los que se encuentra dentro de la lista usando <code style="color: #0ad1b8">oneOf()</code>. Se obtiene el valor que hay dentro de <code style="color: #0ad1b8">password</code> usando <code style="color: #0ad1b8">Yup.ref("password")</code> y así se accede a la propiedad <code style="color: #0ad1b8">password</code> y si no esta se lanza el mensaje: <code style="color: #0ad1b8">"¡Password must match!"</code>.
``` js
confirm: Yup.string()
	.when('password',{
		is: value => (value && value.length > 0 ? true : false),
		then: Yup.string().oneOf(
			[Yup.ref("password")], '¡Password must match!'
		)
}).required('You must confirm the password')
```
5. Usando <code style="color: #0ad1b8">component='div'</code> en el componente <code style="color: #0ad1b8">ErrorMessage</code> sirve para poner dicho componente dentro de un <code style="color: #0ad1b8">div</code>. Los siguientes ejemplos obtienen el mismo resultado.
``` js
{
	errors.username && touched.username && (
		<div>
			<ErrorMessage name="username"></ErrorMessage>
		</div>
	)
}
```

``` js
{
	errors.email && touched.email && (
		<ErrorMessage name="email" component='div'></ErrorMessage>
	)
}
```

``` js
{/* Gestion de errores de "Password" de forma normal */}
{
	errors.password && touched.password && (
		<div className='error'>
			<p> {errors.password} </p>
		</div>
	)
}
```