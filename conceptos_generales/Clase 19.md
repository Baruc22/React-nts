_____
* <code style="color: #0ad1b8">Sincronia</code>: algunos procesos son de tipo asíncrono, ya que puede tardar cierto tiempo, por ejemplo, peticiones <code style="color: #0ad1b8">http</code>, leer algún archivo, leer una imagen de <code style="color: #0ad1b8">assets</code>, etc.
	* palabra reservada <code style="color: #0ad1b8">async</code> de JavaScript que permite trabajar con la sincronía dentro de una función y la palabra <code style="color: #0ad1b8">await</code> que sirve para hacer paradas dentro de nuestro código y que se pueda ir ejecutando de forma ordenada o forzar la sincroniza dentro de un proceso asíncrono, es decir, intentar evitar  que nos adelantemos a la ejecución o intentemos acceder a un determinado valor antes de tenerlo.
	
* Función asíncrona:
``` js
async function generateNumber() {
	return 1;
}
```
* <code style="color: #0ad1b8">Promise</code>: es un tipo de dato creado para poder gestionar los procesos asíncronos. 
	* <code style="color: #0ad1b8">.resolve</code>: devolver el dato final.
	* <code style="color: #0ad1b8">.all</code>: devolver información de todos los resultados de distintas promesas que se tienen que resolver.
	* <code style="color: #0ad1b8">.reject</code>: sirve para generar una promesa que ah sido rechazada por algún tipo de error.
	* <code style="color: #0ad1b8">.race</code>: generar una promesa que se resuelve o se rechaza cuando otras promesas son resueltas o rechazadas.
	* <code style="color: #0ad1b8">.allSettled:</code> sirve para comprobar cuando todas las promesas están ya listas.
	* <code style="color: #0ad1b8">.any</code>: comprobar si cualquiera de las promesas a sido completada.
* Hasta que una promesa no se resuelve, no se tiene el valor final del dato.
* Con la palabra reservada <code style="color: #0ad1b8">.then</code> para todas las funciones que devuelvan una promesa o que sean asíncronas es la forma en que se espera la resolución de esa promesa.
* Con <code style="color: #0ad1b8">.catch</code> devuelve el error que pudo ocurrir con la promesa. (es una buena practica manejar las promesas con <code style="color: #0ad1b8">.then</code> y <code style="color: #0ad1b8">.catch</code>).

```js
generateNumber()
	.then((response) => alert(`Response: ${response}`))
	.catch((error) => alert(`Somethin went wrong: ${error}`))
```

* Con <code style="color: #0ad1b8">.finally</code> se termina el proceso de una promesa, se ejecuta ya sea que todo salio bien o existió algún error.
* Un <code style="color: #0ad1b8">CallBack</code> es una función que se pasa como un argumento a otra función para que se ejecute en determinado caso, por otro lado, una promesa es ejecutar algo que se va a cumplir en el futuro.
* Estados de una promesa:
	* <code style="color: #0ad1b8">pendding</code>: cuando la promesa esta todavía pendiente.
	* <code style="color: #0ad1b8">fulfilled</code>: cuando la promesa se ha completado y se puede ejecutar el <code style="color: #0ad1b8">.then</code> y <code style="color: #0ad1b8">.finally</code>.
	* <code style="color: #0ad1b8">rejected</code>: cuando la promesa a sido rechazada o se ha generado un error.
* Ciclo de vida de una promesa:
![cicloVida_promises](img/promises.png)

### Observables

Los valores observables se diferencian de una promesa, en que un observable puede devolver varios valores. Los observables y las promesas se manejan de manera asíncrona.

| tipo de ejecución          | sincrono | asincrono  |
| -------------------------- | -------- | ---------- |
| devuelve múltiples valores | iterador | observable |
| devuelve un solo valor     | función  | promesa    |
==Los observables emiten valores continuamente (otra forma de verlo es, que los observables resuelven promesas continuamente). ==