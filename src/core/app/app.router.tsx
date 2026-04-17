import { Route, Routes } from 'react-router'

interface IRoute {
  path: string
  page: React.ReactNode
}

const RouterData: IRoute[] = [
]


const AppRouter: React.FC = () => {
  return (
    <Routes>
      {RouterData.map((route) => (
        <Route
          key={route.path}
          path={route.path}
          element={route.page}
        />
      ))}
    </Routes>
  )
}

export default AppRouter