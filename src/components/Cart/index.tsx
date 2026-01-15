import { useFormik } from 'formik'
import * as Yup from 'yup'
import { IMaskInput } from 'react-imask'
import { BarLoader } from 'react-spinners'
import { useAppSelector, useAppDispatch } from '../../store/hooks'
import {
    selectCartItems,
    selectIsCartOpen,
    selectCurrentStep,
    selectOrderId,
    selectCartTotal,
    selectIsLoading,
    selectError,
    removeItem,
    closeCart,
    setStep,
    clearError,
    submitOrder
} from '../../store/cartSlice'
import type { DeliveryInfo, PaymentInfo } from '../../store/cartSlice'
import * as S from './styles'

const deliverySchema = Yup.object().shape({
    receiver: Yup.string()
        .min(3, 'Nome deve ter pelo menos 3 caracteres')
        .required('Campo obrigatorio'),
    address: Yup.string()
        .min(5, 'Endereco deve ter pelo menos 5 caracteres')
        .required('Campo obrigatorio'),
    city: Yup.string()
        .min(2, 'Cidade deve ter pelo menos 2 caracteres')
        .required('Campo obrigatorio'),
    cep: Yup.string()
        .matches(/^\d{5}-?\d{3}$/, 'CEP invalido')
        .required('Campo obrigatorio'),
    number: Yup.string()
        .matches(/^\d+$/, 'Somente numeros')
        .required('Campo obrigatorio'),
    complement: Yup.string()
})

const paymentSchema = Yup.object().shape({
    cardName: Yup.string()
        .min(3, 'Nome deve ter pelo menos 3 caracteres')
        .required('Campo obrigatorio'),
    cardNumber: Yup.string()
        .matches(/^\d{4}\s?\d{4}\s?\d{4}\s?\d{4}$/, 'Numero do cartao invalido')
        .required('Campo obrigatorio'),
    cvv: Yup.string()
        .matches(/^\d{3,4}$/, 'CVV invalido')
        .required('Campo obrigatorio'),
    expiryMonth: Yup.string()
        .matches(/^(0[1-9]|1[0-2])$/, 'Mes invalido (01-12)')
        .required('Campo obrigatorio'),
    expiryYear: Yup.string()
        .matches(/^\d{4}$/, 'Ano invalido')
        .test('future-year', 'Ano deve ser atual ou futuro', (value) => {
            if (!value) return false
            return parseInt(value, 10) >= new Date().getFullYear()
        })
        .required('Campo obrigatorio')
})

export const Cart = () => {
    const dispatch = useAppDispatch()
    const items = useAppSelector(selectCartItems)
    const isOpen = useAppSelector(selectIsCartOpen)
    const currentStep = useAppSelector(selectCurrentStep)
    const orderId = useAppSelector(selectOrderId)
    const total = useAppSelector(selectCartTotal)
    const isLoading = useAppSelector(selectIsLoading)
    const error = useAppSelector(selectError)

    const deliveryFormik = useFormik<DeliveryInfo>({
        initialValues: {
            receiver: '',
            address: '',
            city: '',
            cep: '',
            number: '',
            complement: ''
        },
        validationSchema: deliverySchema,
        onSubmit: () => {
            dispatch(setStep('payment'))
        }
    })

    const paymentFormik = useFormik<PaymentInfo>({
        initialValues: {
            cardName: '',
            cardNumber: '',
            cvv: '',
            expiryMonth: '',
            expiryYear: ''
        },
        validationSchema: paymentSchema,
        onSubmit: (values) => {
            dispatch(submitOrder({
                deliveryInfo: deliveryFormik.values,
                paymentInfo: values,
                items
            }))
        }
    })

    const formatPrice = (price: number) => {
        return `R$ ${price.toFixed(2).replace('.', ',')}`
    }

    const handleCloseCart = () => {
        dispatch(closeCart())
        dispatch(clearError())
        deliveryFormik.resetForm()
        paymentFormik.resetForm()
    }

    const handleRemoveItem = (id: number) => {
        dispatch(removeItem(id))
    }

    const handleSetStep = (step: 'cart' | 'delivery' | 'payment' | 'confirmation') => {
        dispatch(setStep(step))
    }

    const getFieldError = (formik: typeof deliveryFormik | typeof paymentFormik, field: string) => {
        const touched = formik.touched[field as keyof typeof formik.touched]
        const error = formik.errors[field as keyof typeof formik.errors]
        return touched && error ? error : null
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
                        <form onSubmit={deliveryFormik.handleSubmit}>
                            <S.Form>
                                <S.Label>Quem ira receber</S.Label>
                                <S.Input
                                    name="receiver"
                                    value={deliveryFormik.values.receiver}
                                    onChange={deliveryFormik.handleChange}
                                    onBlur={deliveryFormik.handleBlur}
                                />
                                {getFieldError(deliveryFormik, 'receiver') && (
                                    <S.ErrorMessage>{getFieldError(deliveryFormik, 'receiver')}</S.ErrorMessage>
                                )}

                                <S.Label>Endereco</S.Label>
                                <S.Input
                                    name="address"
                                    value={deliveryFormik.values.address}
                                    onChange={deliveryFormik.handleChange}
                                    onBlur={deliveryFormik.handleBlur}
                                />
                                {getFieldError(deliveryFormik, 'address') && (
                                    <S.ErrorMessage>{getFieldError(deliveryFormik, 'address')}</S.ErrorMessage>
                                )}

                                <S.Label>Cidade</S.Label>
                                <S.Input
                                    name="city"
                                    value={deliveryFormik.values.city}
                                    onChange={deliveryFormik.handleChange}
                                    onBlur={deliveryFormik.handleBlur}
                                />
                                {getFieldError(deliveryFormik, 'city') && (
                                    <S.ErrorMessage>{getFieldError(deliveryFormik, 'city')}</S.ErrorMessage>
                                )}

                                <S.Row>
                                    <S.InputGroup>
                                        <S.Label>CEP</S.Label>
                                        <IMaskInput
                                            mask="00000-000"
                                            value={deliveryFormik.values.cep}
                                            onAccept={(value) => deliveryFormik.setFieldValue('cep', value)}
                                            onBlur={() => deliveryFormik.setFieldTouched('cep', true)}
                                            style={{
                                                width: '100%',
                                                padding: '8px',
                                                border: 'none',
                                                backgroundColor: '#FFEBD9',
                                                color: '#E66767',
                                                fontSize: '14px',
                                                marginBottom: '8px'
                                            }}
                                        />
                                        {getFieldError(deliveryFormik, 'cep') && (
                                            <S.ErrorMessage>{getFieldError(deliveryFormik, 'cep')}</S.ErrorMessage>
                                        )}
                                    </S.InputGroup>
                                    <S.InputGroup>
                                        <S.Label>Numero</S.Label>
                                        <S.Input
                                            name="number"
                                            value={deliveryFormik.values.number}
                                            onChange={deliveryFormik.handleChange}
                                            onBlur={deliveryFormik.handleBlur}
                                        />
                                        {getFieldError(deliveryFormik, 'number') && (
                                            <S.ErrorMessage>{getFieldError(deliveryFormik, 'number')}</S.ErrorMessage>
                                        )}
                                    </S.InputGroup>
                                </S.Row>

                                <S.Label>Complemento (opcional)</S.Label>
                                <S.Input
                                    name="complement"
                                    value={deliveryFormik.values.complement}
                                    onChange={deliveryFormik.handleChange}
                                    onBlur={deliveryFormik.handleBlur}
                                />
                            </S.Form>
                            <S.Button type="submit">
                                Continuar com o pagamento
                            </S.Button>
                            <S.ButtonSecondary type="button" onClick={() => handleSetStep('cart')}>
                                Voltar para o carrinho
                            </S.ButtonSecondary>
                        </form>
                    </>
                )}

                {currentStep === 'payment' && (
                    <>
                        <S.StepTitle>Pagamento - Valor a pagar {formatPrice(total)}</S.StepTitle>
                        {error && <S.ErrorAlert>{error}</S.ErrorAlert>}
                        {isLoading ? (
                            <S.LoaderContainer>
                                <BarLoader color="#FFEBD9" width={200} />
                                <p>Processando pagamento...</p>
                            </S.LoaderContainer>
                        ) : (
                            <form onSubmit={paymentFormik.handleSubmit}>
                                <S.Form>
                                    <S.Label>Nome no cartao</S.Label>
                                    <S.Input
                                        name="cardName"
                                        value={paymentFormik.values.cardName}
                                        onChange={paymentFormik.handleChange}
                                        onBlur={paymentFormik.handleBlur}
                                    />
                                    {getFieldError(paymentFormik, 'cardName') && (
                                        <S.ErrorMessage>{getFieldError(paymentFormik, 'cardName')}</S.ErrorMessage>
                                    )}

                                    <S.Row>
                                        <S.InputGroup style={{ flex: 2 }}>
                                            <S.Label>Numero do cartao</S.Label>
                                            <IMaskInput
                                                mask="0000 0000 0000 0000"
                                                value={paymentFormik.values.cardNumber}
                                                onAccept={(value) => paymentFormik.setFieldValue('cardNumber', value)}
                                                onBlur={() => paymentFormik.setFieldTouched('cardNumber', true)}
                                                style={{
                                                    width: '100%',
                                                    padding: '8px',
                                                    border: 'none',
                                                    backgroundColor: '#FFEBD9',
                                                    color: '#E66767',
                                                    fontSize: '14px',
                                                    marginBottom: '8px'
                                                }}
                                            />
                                            {getFieldError(paymentFormik, 'cardNumber') && (
                                                <S.ErrorMessage>{getFieldError(paymentFormik, 'cardNumber')}</S.ErrorMessage>
                                            )}
                                        </S.InputGroup>
                                        <S.InputGroup style={{ flex: 1 }}>
                                            <S.Label>CVV</S.Label>
                                            <IMaskInput
                                                mask="0000"
                                                value={paymentFormik.values.cvv}
                                                onAccept={(value) => paymentFormik.setFieldValue('cvv', value)}
                                                onBlur={() => paymentFormik.setFieldTouched('cvv', true)}
                                                style={{
                                                    width: '100%',
                                                    padding: '8px',
                                                    border: 'none',
                                                    backgroundColor: '#FFEBD9',
                                                    color: '#E66767',
                                                    fontSize: '14px',
                                                    marginBottom: '8px'
                                                }}
                                            />
                                            {getFieldError(paymentFormik, 'cvv') && (
                                                <S.ErrorMessage>{getFieldError(paymentFormik, 'cvv')}</S.ErrorMessage>
                                            )}
                                        </S.InputGroup>
                                    </S.Row>

                                    <S.Row>
                                        <S.InputGroup>
                                            <S.Label>Mes de vencimento</S.Label>
                                            <IMaskInput
                                                mask="00"
                                                value={paymentFormik.values.expiryMonth}
                                                onAccept={(value) => paymentFormik.setFieldValue('expiryMonth', value)}
                                                onBlur={() => paymentFormik.setFieldTouched('expiryMonth', true)}
                                                placeholder="MM"
                                                style={{
                                                    width: '100%',
                                                    padding: '8px',
                                                    border: 'none',
                                                    backgroundColor: '#FFEBD9',
                                                    color: '#E66767',
                                                    fontSize: '14px',
                                                    marginBottom: '8px'
                                                }}
                                            />
                                            {getFieldError(paymentFormik, 'expiryMonth') && (
                                                <S.ErrorMessage>{getFieldError(paymentFormik, 'expiryMonth')}</S.ErrorMessage>
                                            )}
                                        </S.InputGroup>
                                        <S.InputGroup>
                                            <S.Label>Ano de vencimento</S.Label>
                                            <IMaskInput
                                                mask="0000"
                                                value={paymentFormik.values.expiryYear}
                                                onAccept={(value) => paymentFormik.setFieldValue('expiryYear', value)}
                                                onBlur={() => paymentFormik.setFieldTouched('expiryYear', true)}
                                                placeholder="AAAA"
                                                style={{
                                                    width: '100%',
                                                    padding: '8px',
                                                    border: 'none',
                                                    backgroundColor: '#FFEBD9',
                                                    color: '#E66767',
                                                    fontSize: '14px',
                                                    marginBottom: '8px'
                                                }}
                                            />
                                            {getFieldError(paymentFormik, 'expiryYear') && (
                                                <S.ErrorMessage>{getFieldError(paymentFormik, 'expiryYear')}</S.ErrorMessage>
                                            )}
                                        </S.InputGroup>
                                    </S.Row>
                                </S.Form>
                                <S.Button type="submit">
                                    Finalizar pagamento
                                </S.Button>
                                <S.ButtonSecondary type="button" onClick={() => handleSetStep('delivery')}>
                                    Voltar para a edicao de endereco
                                </S.ButtonSecondary>
                            </form>
                        )}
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
                        <S.Button onClick={handleCloseCart}>
                            Concluir
                        </S.Button>
                    </>
                )}
            </S.SideMenu>
        </>
    )
}
