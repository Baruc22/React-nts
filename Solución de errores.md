> [!WARNING]
> <code style="color: #adbd26"> @babel/plugin-proposal-private-property-in-object  </code> 

 Si se muestra una advertencia relacionada con esta dependencia, lo que se puede hacer para solucionarla es, agregar en el archivo <code style="color: #0ad1b8"> package.json </code>,  dentro de la sección <code style="color: #0ad1b8"> "devDependencies" </code>  lo siguiente:

```
"devDependencies": {

	"@babel/plugin-proposal-private-property-in-object": "^7.21.0-placeholder-for-preset-env.2"

}
```

Para saber la versión correcta del paquete (<code style="color: #0ad1b8"> "^7.21.0-placeholder-for-preset-env.2" </code>) se puede buscar en la siguiente ruta: **node_modules/@babel/plugin-proposal-private-property-in-object/package.json**

> [!TIP]
> Si la sección <code style="color: #0ad1b8"> "devDependencies" </code> no aparece en el archivo <code style="color: #0ad1b8"> package.json </code> se puede agregar manualmente después de la sección <code style="color: #0ad1b8"> "dependencies" </code>

____

> [!DANGER]
> <code style="color: #adbd26">Error: Failed to initialize watch plugin "node_modules/jest-watch-typeahead/filename.js" </code> 

Este error se muestra a partir de agregar <code style="color: #0ad1b8"> Jest </code> , el cual permite realizar pruebas. El error se debe a la incompatibilidad de versiones. Para solucionarlo basta con instalar la versión adecuada de <code style="color: #0ad1b8"> jest-watch-typeahead </code> , en este caso se soluciona ejecutando lo siguiente:

```
npm i -D --exact jest-watch-typeahead@0.6.5
```

Donde:

*  <code style="color: #0ad1b8"> npm i </code> es una abreviatura de <code style="color: #0ad1b8"> npm install </code> , que se utiliza para instalar uno o más paquetes en el proyecto.
* <code style="color: #0ad1b8"> -D </code> es una bandera que indica que el paquete debe ser instalado como una dependencia de desarrollo (<code style="color: #0ad1b8"> devDependency </code>). Esto significa que el paquete se utilizará solo durante el desarrollo y no se incluirá en el paquete final en producción.
* <code style="color: #0ad1b8"> --exact </code> es una bandera que asegura que la versión del paquete que se instala es exactamente la especificada. Sin esta bandera, <code style="color: #0ad1b8"> npm </code> podría instalar una versión diferente si hay actualizaciones menores o parches disponibles. 
* <code style="color: #0ad1b8"> jest-watch-typeahead@0.6.5 </code> Especifica el paquete que se va a instalar, en este caso, <code style="color: #0ad1b8"> jest-watch-typeahead </code>, y la versión exacta que se desea, <code style="color: #0ad1b8"> 0.6.5 </code> .

> [!TIP]
> Para mas detalles sobre esta solución se puede visitar el siguiente link: [ 'Failed to initialize watch plugin' when running tests for newly created app](https://github.com/facebook/create-react-app/issues/11792)

____







