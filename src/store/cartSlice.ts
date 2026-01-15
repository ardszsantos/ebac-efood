import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { Product } from '../services/api'
import { submitCheckout } from '../services/api'
import type { CheckoutPayload, CheckoutResponse } from '../services/api'

export interface CartItem extends Product {
    quantity: number
}

export type CheckoutStep = 'cart' | 'delivery' | 'payment' | 'confirmation'

export interface DeliveryInfo {
    receiver: string
    address: string
    city: string
    cep: string
    number: string
    complement: string
}

export interface PaymentInfo {
    cardName: string
    cardNumber: string
    cvv: string
    expiryMonth: string
    expiryYear: string
}

interface CartState {
    items: CartItem[]
    isOpen: boolean
    currentStep: CheckoutStep
    orderId: string | null
    isLoading: boolean
    error: string | null
}

const initialState: CartState = {
    items: [],
    isOpen: false,
    currentStep: 'cart',
    orderId: null,
    isLoading: false,
    error: null
}

// Async thunk para submeter o pedido
export const submitOrder = createAsyncThunk<
    CheckoutResponse,
    { deliveryInfo: DeliveryInfo; paymentInfo: PaymentInfo; items: CartItem[] },
    { rejectValue: string }
>(
    'cart/submitOrder',
    async ({ deliveryInfo, paymentInfo, items }, { rejectWithValue }) => {
        try {
            const payload: CheckoutPayload = {
                products: items.map(item => ({
                    id: item.id,
                    price: item.price
                })),
                delivery: {
                    receiver: deliveryInfo.receiver,
                    address: {
                        description: deliveryInfo.address,
                        city: deliveryInfo.city,
                        zipCode: deliveryInfo.cep.replace(/\D/g, ''),
                        number: parseInt(deliveryInfo.number, 10) || 0,
                        complement: deliveryInfo.complement || ''
                    }
                },
                payment: {
                    card: {
                        name: paymentInfo.cardName,
                        number: paymentInfo.cardNumber.replace(/\s/g, ''),
                        code: parseInt(paymentInfo.cvv, 10),
                        expires: {
                            month: parseInt(paymentInfo.expiryMonth, 10),
                            year: parseInt(paymentInfo.expiryYear, 10)
                        }
                    }
                }
            }

            const response = await submitCheckout(payload)
            return response
        } catch (error) {
            return rejectWithValue(
                error instanceof Error ? error.message : 'Erro ao processar pedido'
            )
        }
    }
)

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addItem: (state, action: PayloadAction<Product>) => {
            const existingItem = state.items.find(item => item.id === action.payload.id)
            if (existingItem) {
                existingItem.quantity += 1
            } else {
                state.items.push({ ...action.payload, quantity: 1 })
            }
            state.isOpen = true
            state.currentStep = 'cart'
        },
        removeItem: (state, action: PayloadAction<number>) => {
            state.items = state.items.filter(item => item.id !== action.payload)
        },
        openCart: (state) => {
            state.isOpen = true
            state.currentStep = 'cart'
        },
        closeCart: (state) => {
            state.isOpen = false
            if (state.currentStep === 'confirmation') {
                state.currentStep = 'cart'
                state.orderId = null
                state.error = null
            }
        },
        setStep: (state, action: PayloadAction<CheckoutStep>) => {
            state.currentStep = action.payload
        },
        clearCart: (state) => {
            state.items = []
        },
        clearError: (state) => {
            state.error = null
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(submitOrder.pending, (state) => {
                state.isLoading = true
                state.error = null
            })
            .addCase(submitOrder.fulfilled, (state, action) => {
                state.isLoading = false
                state.orderId = action.payload.orderId
                state.currentStep = 'confirmation'
                state.items = []
            })
            .addCase(submitOrder.rejected, (state, action) => {
                state.isLoading = false
                state.error = action.payload || 'Erro desconhecido'
            })
    }
})

export const {
    addItem,
    removeItem,
    openCart,
    closeCart,
    setStep,
    clearCart,
    clearError
} = cartSlice.actions

// Selectors
export const selectCartItems = (state: { cart: CartState }) => state.cart.items
export const selectIsCartOpen = (state: { cart: CartState }) => state.cart.isOpen
export const selectCurrentStep = (state: { cart: CartState }) => state.cart.currentStep
export const selectOrderId = (state: { cart: CartState }) => state.cart.orderId
export const selectIsLoading = (state: { cart: CartState }) => state.cart.isLoading
export const selectError = (state: { cart: CartState }) => state.cart.error
export const selectCartTotal = (state: { cart: CartState }) =>
    state.cart.items.reduce((total, item) => total + item.price * item.quantity, 0)
export const selectCartItemCount = (state: { cart: CartState }) =>
    state.cart.items.reduce((count, item) => count + item.quantity, 0)

export default cartSlice.reducer
