import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { Product } from '../services/api'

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

interface CartState {
    items: CartItem[]
    isOpen: boolean
    currentStep: CheckoutStep
    orderId: string | null
}

const initialState: CartState = {
    items: [],
    isOpen: false,
    currentStep: 'cart',
    orderId: null
}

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
            }
        },
        setStep: (state, action: PayloadAction<CheckoutStep>) => {
            state.currentStep = action.payload
        },
        clearCart: (state) => {
            state.items = []
        },
        finishOrder: (state) => {
            const newOrderId = `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
            state.orderId = newOrderId
            state.currentStep = 'confirmation'
            state.items = []
        }
    }
})

export const {
    addItem,
    removeItem,
    openCart,
    closeCart,
    setStep,
    clearCart,
    finishOrder
} = cartSlice.actions

// Selectors
export const selectCartItems = (state: { cart: CartState }) => state.cart.items
export const selectIsCartOpen = (state: { cart: CartState }) => state.cart.isOpen
export const selectCurrentStep = (state: { cart: CartState }) => state.cart.currentStep
export const selectOrderId = (state: { cart: CartState }) => state.cart.orderId
export const selectCartTotal = (state: { cart: CartState }) =>
    state.cart.items.reduce((total, item) => total + item.price * item.quantity, 0)
export const selectCartItemCount = (state: { cart: CartState }) =>
    state.cart.items.reduce((count, item) => count + item.quantity, 0)

export default cartSlice.reducer
