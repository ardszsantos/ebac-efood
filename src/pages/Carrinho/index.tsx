import { useNavigate } from 'react-router-dom'
import { Header } from '../../components/Header'
import { Footer } from '../../components/Footer'
import { useAppSelector, useAppDispatch } from '../../store/hooks'
import {
    selectCartItems,
    selectCartTotal,
    selectCartItemCount,
    removeItem,
    openCart
} from '../../store/cartSlice'
import * as S from './styles'

const Carrinho = () => {
    const navigate = useNavigate()
    const dispatch = useAppDispatch()
    const items = useAppSelector(selectCartItems)
    const total = useAppSelector(selectCartTotal)
    const itemCount = useAppSelector(selectCartItemCount)

    const formatPrice = (price: number) => {
        return `R$ ${price.toFixed(2).replace('.', ',')}`
    }

    const handleRemoveItem = (id: number) => {
        dispatch(removeItem(id))
    }

    const handleCheckout = () => {
        dispatch(openCart())
    }

    const handleContinueShopping = () => {
        navigate('/')
    }

    return (
        <>
            <Header />
            <div className="container">
                <S.Container>
                    <S.Title>Carrinho</S.Title>
                    {items.length === 0 ? (
                        <S.EmptyCart>
                            <S.EmptyCartText>
                                Seu carrinho esta vazio
                            </S.EmptyCartText>
                            <S.ContinueShoppingButton onClick={handleContinueShopping}>
                                Continuar comprando
                            </S.ContinueShoppingButton>
                        </S.EmptyCart>
                    ) : (
                        <S.Content>
                            <S.CartItemsList>
                                {items.map(item => (
                                    <S.CartItem key={item.id}>
                                        <S.CartItemImage src={item.img} alt={item.title} />
                                        <S.CartItemInfo>
                                            <div>
                                                <S.CartItemTitle>{item.title}</S.CartItemTitle>
                                                <S.CartItemDescription>
                                                    {item.description}
                                                </S.CartItemDescription>
                                            </div>
                                            <S.CartItemDetails>
                                                <div>
                                                    <S.CartItemPrice>
                                                        {formatPrice(item.price * item.quantity)}
                                                    </S.CartItemPrice>
                                                    <S.CartItemQuantity>
                                                        {' '}(Qtd: {item.quantity})
                                                    </S.CartItemQuantity>
                                                </div>
                                                <S.RemoveButton onClick={() => handleRemoveItem(item.id)}>
                                                    Remover
                                                </S.RemoveButton>
                                            </S.CartItemDetails>
                                        </S.CartItemInfo>
                                    </S.CartItem>
                                ))}
                            </S.CartItemsList>
                            <S.Summary>
                                <S.SummaryTitle>Resumo do pedido</S.SummaryTitle>
                                <S.SummaryRow>
                                    <span>Itens ({itemCount})</span>
                                    <span>{formatPrice(total)}</span>
                                </S.SummaryRow>
                                <S.SummaryTotal>
                                    <span>Total</span>
                                    <span>{formatPrice(total)}</span>
                                </S.SummaryTotal>
                                <S.CheckoutButton onClick={handleCheckout}>
                                    Finalizar compra
                                </S.CheckoutButton>
                            </S.Summary>
                        </S.Content>
                    )}
                </S.Container>
            </div>
            <Footer />
        </>
    )
}

export default Carrinho
