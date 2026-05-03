import { RouterProvider } from 'react-router'
import {createBrowserRouter} from 'react-router-dom'
import './App.css'
import { AppLayout } from './components/layout/AppLayout'
import { CountryDetails } from './components/layout/CountryDetails'
import About from './pages/About'
import Contact from './pages/Contact'
import Country from './pages/Country'
import Errorpage from './pages/Errorpage'
import { Home } from './pages/Home'

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    errorElement : <Errorpage />,
    children : [
      {
        path: '/',
        element: <Home></Home>
      },
      {
        path: 'about',
        element: <About></About>
      },
      {
        path: 'contact',
        element: <Contact></Contact>
      },
      {
        path: 'country',
        element: <Country></Country>
      },
      {
        path: 'country/:id',
        element: <CountryDetails ></CountryDetails>
      },

    ]
  },

 
])
function App() {

  return (
    <RouterProvider router={router}>

    </RouterProvider>
  )
}

export default App
