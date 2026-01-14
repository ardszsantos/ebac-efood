import { logo } from '../../assets'
import { useAppSelector, useAppDispatch } from '../../store/hooks'
import { selectCartItemCount, openCart } from '../../store/cartSlice'
import * as S from './styles'

interface HeaderProps {
    showRestaurantLink?: boolean
}

export const Header = ({ showRestaurantLink = false }: HeaderProps) => {
    const dispatch = useAppDispatch()
    const itemCount = useAppSelector(selectCartItemCount)

    const handleOpenCart = () => {
        dispatch(openCart())
    }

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
                    <S.CartInfo onClick={handleOpenCart}>
                        {itemCount} produto(s) no carrinho
                    </S.CartInfo>
                )}
            </S.HeaderContent>
        </S.HeaderContainer>
    )
}
