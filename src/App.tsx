import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from 'styled-components'

import { GlobalStyles } from './styles/GlobalStyles'
import AppRoutes from './routes'
import theme from './styles/theme'
import { Cart } from './components/Cart'

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        <GlobalStyles />
        <AppRoutes />
        <Cart />
      </ThemeProvider>
    </BrowserRouter>
  )
}

export default App
