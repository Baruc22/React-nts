___
1. Para pasar <code style="color: #0ad1b8">props</code> de una forma genérica se puede utilizar de la siguiente forma y para acceder a la <code style="color: #0ad1b8">prop</code> específica se utiliza en punto <code style="color: #0ad1b8">props.logoutAction</code>.
``` jsx
const LogoutButton = (props) => {
	return (	
		<button onClick={props.logoutAction}>Logout</button>	
	)
}
```
2. Si se quiere especificar directamente la <code style="color: #0ad1b8">prop</code> que se esta recibiendo se pone de la siguiente manera y con <code style="color: #0ad1b8">propTypes</code> se puede especificar que tipo es el <code style="color: #0ad1b8">prop</code> (función, booleano, ...)
``` jsx
const LoginButton = ({loginAction}) => {
	return (	
		<button onClick={loginAction}>Logint</button>	
	)
}
```
