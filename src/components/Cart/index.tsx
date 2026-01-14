import { useState } from 'react'
import { useAppSelector, useAppDispatch } from '../../store/hooks'
import {
    selectCartItems,
    selectIsCartOpen,
    selectCurrentStep,
    selectOrderId,
    selectCartTotal,
    removeItem,
    closeCart,
    setStep,
    finishOrder
} from '../../store/cartSlice'
import * as S from './styles'

export const Cart = () => {
    const dispatch = useAppDispatch()
    const items = useAppSelector(selectCartItems)
    const isOpen = useAppSelector(selectIsCartOpen)
    const currentStep = useAppSelector(selectCurrentStep)
    const orderId = useAppSelector(selectOrderId)
    const total = useAppSelector(selectCartTotal)

    const [deliveryInfo, setDeliveryInfo] = useState({
        receiver: '',
        address: '',
        city: '',
        cep: '',
        number: '',
        complement: ''
    })

    const [paymentInfo, setPaymentInfo] = useState({
        cardName: '',
        cardNumber: '',
        cvv: '',
        expiryMonth: '',
        expiryYear: ''
    })

    const formatPrice = (price: number) => {
        return `R$ ${price.toFixed(2).replace('.', ',')}`
    }

    const handleDeliveryChange = (field: string, value: string) => {
        setDeliveryInfo(prev => ({ ...prev, [field]: value }))
    }

    const handlePaymentChange = (field: string, value: string) => {
        setPaymentInfo(prev => ({ ...prev, [field]: value }))
    }

    const handleFinishOrder = () => {
        dispatch(finishOrder())
    }

    const handleCloseCart = () => {
        dispatch(closeCart())
    }

    const handleRemoveItem = (id: number) => {
        dispatch(removeItem(id))
    }

    const handleSetStep = (step: 'cart' | 'delivery' | 'payment' | 'confirmation') => {
        dispatch(setStep(step))
    }

    if (!isOpen) return null

    return (
        <>
            <S.Overlay onClick={handleCloseCart} />
            <S.SideMenu>
                {currentStep === 'cart' && (
                    <>
                        {items.length === 0 ? (
                            <S.EmptyCart>Carrinho vazio</S.EmptyCart>
                        ) : (
                            <>
                                <S.CartItems>
                                    {items.map(item => (
                                        <S.CartItem key={item.id}>
                                            <S.CartItemImage src={item.img} alt={item.title} />
                                            <S.CartItemInfo>
                                                <S.CartItemTitle>{item.title}</S.CartItemTitle>
                                                <S.CartItemPrice>{formatPrice(item.price)}</S.CartItemPrice>
                                            </S.CartItemInfo>
                                            <S.RemoveButton onClick={() => handleRemoveItem(item.id)}>
                                                X
                                            </S.RemoveButton>
                                        </S.CartItem>
                                    ))}
                                </S.CartItems>
                                <S.CartTotal>
                                    <span>Valor total</span>
                                    <span>{formatPrice(total)}</span>
                                </S.CartTotal>
                                <S.Button onClick={() => handleSetStep('delivery')}>
                                    Continuar com a entrega
                                </S.Button>
                            </>
                        )}
                    </>
                )}

                {currentStep === 'delivery' && (
                    <>
                        <S.StepTitle>Entrega</S.StepTitle>
                        <S.Form>
                            <S.Label>Quem ira receber</S.Label>
                            <S.Input
                                value={deliveryInfo.receiver}
                                onChange={(e) => handleDeliveryChange('receiver', e.target.value)}
                            />
                            <S.Label>Endereco</S.Label>
                            <S.Input
                                value={deliveryInfo.address}
                                onChange={(e) => handleDeliveryChange('address', e.target.value)}
                            />
                            <S.Label>Cidade</S.Label>
                            <S.Input
                                value={deliveryInfo.city}
                                onChange={(e) => handleDeliveryChange('city', e.target.value)}
                            />
                            <S.Row>
                                <S.InputGroup>
                                    <S.Label>CEP</S.Label>
                                    <S.Input
                                        value={deliveryInfo.cep}
                                        onChange={(e) => handleDeliveryChange('cep', e.target.value)}
                                    />
                                </S.InputGroup>
                                <S.InputGroup>
                                    <S.Label>Numero</S.Label>
                                    <S.Input
                                        value={deliveryInfo.number}
                                        onChange={(e) => handleDeliveryChange('number', e.target.value)}
                                    />
                                </S.InputGroup>
                            </S.Row>
                            <S.Label>Complemento (opcional)</S.Label>
                            <S.Input
                                value={deliveryInfo.complement}
                                onChange={(e) => handleDeliveryChange('complement', e.target.value)}
                            />
                        </S.Form>
                        <S.Button onClick={() => handleSetStep('payment')}>
                            Continuar com o pagamento
                        </S.Button>
                        <S.ButtonSecondary onClick={() => handleSetStep('cart')}>
                            Voltar para o carrinho
                        </S.ButtonSecondary>
                    </>
                )}

                {currentStep === 'payment' && (
                    <>
                        <S.StepTitle>Pagamento - Valor a pagar {formatPrice(total)}</S.StepTitle>
                        <S.Form>
                            <S.Label>Nome no cartao</S.Label>
                            <S.Input
                                value={paymentInfo.cardName}
                                onChange={(e) => handlePaymentChange('cardName', e.target.value)}
                            />
                            <S.Row>
                                <S.InputGroup style={{ flex: 2 }}>
                                    <S.Label>Numero do cartao</S.Label>
                                    <S.Input
                                        value={paymentInfo.cardNumber}
                                        onChange={(e) => handlePaymentChange('cardNumber', e.target.value)}
                                    />
                                </S.InputGroup>
                                <S.InputGroup style={{ flex: 1 }}>
                                    <S.Label>CVV</S.Label>
                                    <S.Input
                                        value={paymentInfo.cvv}
                                        onChange={(e) => handlePaymentChange('cvv', e.target.value)}
                                    />
                                </S.InputGroup>
                            </S.Row>
                            <S.Row>
                                <S.InputGroup>
                                    <S.Label>Mes de vencimento</S.Label>
                                    <S.Input
                                        value={paymentInfo.expiryMonth}
                                        onChange={(e) => handlePaymentChange('expiryMonth', e.target.value)}
                                    />
                                </S.InputGroup>
                                <S.InputGroup>
                                    <S.Label>Ano de vencimento</S.Label>
                                    <S.Input
                                        value={paymentInfo.expiryYear}
                                        onChange={(e) => handlePaymentChange('expiryYear', e.target.value)}
                                    />
                                </S.InputGroup>
                            </S.Row>
                        </S.Form>
                        <S.Button onClick={handleFinishOrder}>
                            Finalizar pagamento
                        </S.Button>
                        <S.ButtonSecondary onClick={() => handleSetStep('delivery')}>
                            Voltar para a edicao de endereco
                        </S.ButtonSecondary>
                    </>
                )}

                {currentStep === 'confirmation' && (
                    <>
                        <S.StepTitle>Pedido realizado - {orderId}</S.StepTitle>
                        <S.ConfirmationText>
                            Estamos felizes em informar que seu pedido ja esta em processo de preparacao e, em breve, sera entregue no endereco fornecido.
                        </S.ConfirmationText>
                        <S.ConfirmationText>
                            Gostariamos de ressaltar que nossos entregadores nao estao autorizados a realizar cobrancas extras.
                        </S.ConfirmationText>
                        <S.ConfirmationText>
                            Lembre-se da importancia de higienizar as maos apos o recebimento do pedido, garantindo assim sua seguranca e bem-estar durante a refeicao.
                        </S.ConfirmationText>
                        <S.ConfirmationText>
                            Esperamos que desfrute de uma deliciosa e agradavel experiencia gastronomica. Bom apetite!
                        </S.ConfirmationText>
                        <S.MockDataWarning>
                            Aviso: Este e um ambiente de demonstracao. Todos os dados exibidos sao fictcios e mockados para fins de teste de funcionalidade. Nenhuma informacao foi armazenada e nenhuma verificacao foi realizada em nenhuma etapa do processo.
                        </S.MockDataWarning>
                        <S.Button onClick={handleCloseCart}>
                            Concluir
                        </S.Button>
                    </>
                )}
            </S.SideMenu>
        </>
    )
}
