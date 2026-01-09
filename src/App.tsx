import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from 'styled-components'

import { GlobalStyles } from './styles/GlobalStyles'
import AppRoutes from './routes'
import theme from './styles/theme'
import { CartProvider } from './context/CartContext'
import { Cart } from './components/Cart'

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        <CartProvider>
          <GlobalStyles />
          <AppRoutes />
          <Cart />
        </CartProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}

export default App
