import { logo } from '../../assets'
import { useCart } from '../../context/CartContext'
import * as S from './styles'

interface HeaderProps {
    showRestaurantLink?: boolean
}

export const Header = ({ showRestaurantLink = false }: HeaderProps) => {
    const { getItemCount, openCart } = useCart()
    const itemCount = getItemCount()

    return (
        <S.HeaderContainer>
            <S.HeaderContent $centered={!showRestaurantLink}>
                {showRestaurantLink && (
                    <S.NavLink to="/">Restaurantes</S.NavLink>
                )}
                <S.Logo to="/">
                    <img src={logo} alt="efood" />
                </S.Logo>
                {showRestaurantLink && (
                    <S.CartInfo onClick={openCart}>
                        {itemCount} produto(s) no carrinho
                    </S.CartInfo>
                )}
            </S.HeaderContent>
        </S.HeaderContainer>
    )
}
