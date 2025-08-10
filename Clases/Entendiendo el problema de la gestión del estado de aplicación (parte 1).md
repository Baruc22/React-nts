____

>[!IMPORTANT]
>Para esta sección se crea un proyecto nuevo llamado <code style="color: #0ad1b8">ob-reac-redux</code>.

### Gestión del estado de la aplicación con *REDUX*.

* <code style="color: #0ad1b8">Redux</code> es una entre varias soluciones para este problema. 
* <code style="color: #0ad1b8">Redux</code> sirve para gestionar un estado o una información compartida a lo largo de la aplicación por diferentes componentes y que obliga a la actualización de la misma a través de algo llamado los reduxes. Los estados de la aplicación, son básicamente como los estados de los componentes, es decir, un estado inmutable que debe ser sustituido por otro estado. 
* Los reduxes se vana encargar de generar nuevos estados a partir de acciones que se puede despachar desde diferentes componentes.
* Redux lo que busca es encontrar una manera de organización y de gestión del estado de la aplicación de manera eficiente y controlada, de manera que componentes de orden inferior no puedan actualizar el estado de la aplicación sino que serán los componentes de orden superior que despacharan una serie de acciones que serán escuchadas por unos reduxes, que básicamente son una función pura, que recibe una información y opciones la misma en la salida, que genera un nuevo estado a partir de una acción y un contenido. Ese estado es actualizado y todos los componentes que lo escuchan quedan replicados o se les replica la información para que estos actualizan su vista o cualquier cosa.

#### Instalaciones.

```sh
npm install @mui/material

npm install react-router-dom --save

npm i redux react-redux --save

npm install @reduxjs/toolkit
```

Instalar la siguiente extensión en el navegador que ayuda a analizar el estado de la aplicación visualmente desde el navegador: <code style="color: #0ad1b8">Redux DevTools</code>.
### Modificaciones en el proyecto.

* Crear la carpeta <code style="color: #0ad1b8">store</code> dentro de la carpeta <code style="color: #0ad1b8">src</code>.
* Dentro de la carpeta <code style="color: #0ad1b8">store</code>, crear la carpeta <code style="color: #0ad1b8">actions</code>.
	* Dentro de la carpeta <code style="color: #0ad1b8">actions</code> crear el archivo <code style="color: #0ad1b8">actions.js</code>.
* Dentro de la carpeta <code style="color: #0ad1b8">store</code> crear la carpeta <code style="color: #0ad1b8">config</code>.
	* Dentro de la carpeta <code style="color: #0ad1b8">config</code> crear el archivo <code style="color: #0ad1b8">storeConfig.js</code>.
* Dentro de la carpeta <code style="color: #0ad1b8">store</code> crear la carpeta <code style="color: #0ad1b8">reducers</code>.
	* Dentro de la carpeta <code style="color: #0ad1b8">reducers</code> crear el archivo <code style="color: #0ad1b8">todosReducer.js</code>.
	* Dentro de la carpeta <code style="color: #0ad1b8">reducers</code> crear el archivo <code style="color: #0ad1b8">filterReducer.js</code>.
	* Dentro de la carpeta <code style="color: #0ad1b8">reducers</code> crear el archivo <code style="color: #0ad1b8">rootReducer.js</code>.

Al abrir las herramientas de desarrollador en el navegador y teniendo instalado la extensión de <code style="color: #0ad1b8">redux devtools</code> se podrán ver las acciones y el estado de la aplicación. De lado izquierdo se tienen las acciones y del lado derecho se pueden ver también las acciones y los estados.

![Extencion de crhome para ver las acciones y el estado de la palicacion](img/reduxDevTools.png)

> [!INFO]
>  Conceptos generales: [[Clase 23.1]]





