import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'
import type { Product } from '../data/restaurants'

export interface CartItem extends Product {
    quantity: number
}

type CheckoutStep = 'cart' | 'delivery' | 'payment' | 'confirmation'

interface DeliveryInfo {
    receiver: string
    address: string
    city: string
    cep: string
    number: string
    complement: string
}

interface CartContextType {
    items: CartItem[]
    isOpen: boolean
    currentStep: CheckoutStep
    orderId: string | null
    addItem: (product: Product) => void
    removeItem: (productId: number) => void
    getTotal: () => number
    getItemCount: () => number
    openCart: () => void
    closeCart: () => void
    setStep: (step: CheckoutStep) => void
    clearCart: () => void
    finishOrder: (deliveryInfo: DeliveryInfo) => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export const CartProvider = ({ children }: { children: ReactNode }) => {
    const [items, setItems] = useState<CartItem[]>([])
    const [isOpen, setIsOpen] = useState(false)
    const [currentStep, setCurrentStep] = useState<CheckoutStep>('cart')
    const [orderId, setOrderId] = useState<string | null>(null)

    const addItem = (product: Product) => {
        setItems(prev => {
            const existingItem = prev.find(item => item.id === product.id)
            if (existingItem) {
                return prev.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            }
            return [...prev, { ...product, quantity: 1 }]
        })
        setIsOpen(true)
        setCurrentStep('cart')
    }

    const removeItem = (productId: number) => {
        setItems(prev => prev.filter(item => item.id !== productId))
    }

    const getTotal = () => {
        return items.reduce((total, item) => total + item.price * item.quantity, 0)
    }

    const getItemCount = () => {
        return items.reduce((count, item) => count + item.quantity, 0)
    }

    const openCart = () => {
        setIsOpen(true)
        setCurrentStep('cart')
    }

    const closeCart = () => {
        setIsOpen(false)
        if (currentStep === 'confirmation') {
            setCurrentStep('cart')
            setOrderId(null)
        }
    }

    const setStep = (step: CheckoutStep) => {
        setCurrentStep(step)
    }

    const clearCart = () => {
        setItems([])
    }

    const finishOrder = (_deliveryInfo: DeliveryInfo) => {
        const newOrderId = `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
        setOrderId(newOrderId)
        setCurrentStep('confirmation')
        clearCart()
    }

    return (
        <CartContext.Provider
            value={{
                items,
                isOpen,
                currentStep,
                orderId,
                addItem,
                removeItem,
                getTotal,
                getItemCount,
                openCart,
                closeCart,
                setStep,
                clearCart,
                finishOrder
            }}
        >
            {children}
        </CartContext.Provider>
    )
}

export const useCart = () => {
    const context = useContext(CartContext)
    if (!context) {
        throw new Error('useCart must be used within a CartProvider')
    }
    return context
}
