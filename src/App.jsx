import styled from 'styled-components'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import AppLayout from './ui/AppLayout'
import Dashboard from './pages/Dashboard'
import Bookings from './pages/Booking'
import Cabins from './pages/Cabins'
import Users from './pages/Users'
import Settings from './pages/Settings'
import Account from './pages/Account'
import Login from './pages/Login'
import NotFound from './pages/NotFound'
import GlobalStyles from './styles/GlobalStyles'

const StyledH1 = styled.h1`
  color: var(--color-brand-700);
`
function App() {
  const route = createBrowserRouter([
    {path:'' , element:<AppLayout/>,children:[
      {index:true , element:<Navigate replace to ='dashboard'/>},
      { path: 'dashboard', element: <Dashboard /> },
      { path: 'bookings', element: <Bookings /> },
      { path: 'cabins', element: <Cabins /> },
      { path: 'users', element: <Users /> },
      { path: 'settings', element: <Settings /> },
      { path: 'account', element: <Account /> },
    ]},
    {path:'login',element:<Login/>},
    {path:'*',element:<NotFound/>}

  ])
  
  return (
    <>
      <GlobalStyles/>
      <RouterProvider router={route} />
    </>
  )
}

export default App
