import styled from 'styled-components'

export const Container = styled.div`
    min-height: calc(100vh - 298px);
    padding: 40px 0 80px;
`

export const Title = styled.h1`
    font-size: 32px;
    font-weight: 900;
    color: ${({ theme }) => theme.colors.primary};
    margin-bottom: 32px;
`

export const Content = styled.div`
    display: flex;
    gap: 32px;

    @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
        flex-direction: column;
    }
`

export const CartItemsList = styled.div`
    flex: 2;
    display: flex;
    flex-direction: column;
    gap: 16px;
`

export const CartItem = styled.div`
    display: flex;
    gap: 16px;
    background-color: ${({ theme }) => theme.colors.secondary};
    padding: 16px;
    border-radius: 8px;
`

export const CartItemImage = styled.img`
    width: 120px;
    height: 120px;
    object-fit: cover;
    border-radius: 8px;
`

export const CartItemInfo = styled.div`
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
`

export const CartItemTitle = styled.h3`
    font-size: 18px;
    font-weight: 900;
    color: ${({ theme }) => theme.colors.primary};
`

export const CartItemDescription = styled.p`
    font-size: 14px;
    color: ${({ theme }) => theme.colors.primary};
    line-height: 22px;
`

export const CartItemDetails = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
`

export const CartItemPrice = styled.span`
    font-size: 16px;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.primary};
`

export const CartItemQuantity = styled.span`
    font-size: 14px;
    color: ${({ theme }) => theme.colors.primary};
`

export const RemoveButton = styled.button`
    background: none;
    border: none;
    color: ${({ theme }) => theme.colors.primary};
    cursor: pointer;
    font-size: 14px;
    text-decoration: underline;

    &:hover {
        opacity: 0.8;
    }
`

export const Summary = styled.div`
    flex: 1;
    background-color: ${({ theme }) => theme.colors.primary};
    padding: 24px;
    border-radius: 8px;
    height: fit-content;
    color: ${({ theme }) => theme.colors.secondary};
`

export const SummaryTitle = styled.h2`
    font-size: 18px;
    font-weight: 700;
    margin-bottom: 24px;
`

export const SummaryRow = styled.div`
    display: flex;
    justify-content: space-between;
    margin-bottom: 12px;
    font-size: 14px;
`

export const SummaryTotal = styled.div`
    display: flex;
    justify-content: space-between;
    font-size: 18px;
    font-weight: 700;
    margin-top: 16px;
    padding-top: 16px;
    border-top: 1px solid ${({ theme }) => theme.colors.secondary};
`

export const CheckoutButton = styled.button`
    width: 100%;
    background-color: ${({ theme }) => theme.colors.secondary};
    color: ${({ theme }) => theme.colors.primary};
    border: none;
    padding: 12px;
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
    margin-top: 24px;
    border-radius: 4px;

    &:hover {
        opacity: 0.9;
    }

    &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }
`

export const EmptyCart = styled.div`
    text-align: center;
    padding: 80px 0;
`

export const EmptyCartText = styled.p`
    font-size: 18px;
    color: ${({ theme }) => theme.colors.primary};
    margin-bottom: 24px;
`

export const ContinueShoppingButton = styled.button`
    background-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.white};
    border: none;
    padding: 12px 24px;
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
    border-radius: 4px;

    &:hover {
        opacity: 0.9;
    }
`
