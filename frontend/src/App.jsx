import { createBrowserRouter, RouterProvider, useLocation } from 'react-router-dom'
import './App.css'
import { AuthRoutes } from './layouts/AuthRoutes'


const routes = createBrowserRouter([
	{
		path: '',
		element: <div>Bienvenu Boss</div>
	},
	{
		path: '/app',
		element: <AuthRoutes />,
		children: [
			{
				path: '',
				element: <div>I'm the dashboard !</div>
			}
		]
	}
])


function App() {

	return <RouterProvider router={routes} />
}

export default App
