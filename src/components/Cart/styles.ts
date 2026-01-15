import styled from 'styled-components'

export const Overlay = styled.div`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.8);
    z-index: 200;
`

export const SideMenu = styled.aside`
    position: fixed;
    top: 0;
    right: 0;
    width: 360px;
    height: 100vh;
    background-color: ${({ theme }) => theme.colors.primary};
    padding: 32px 8px;
    z-index: 201;
    overflow-y: auto;
    color: ${({ theme }) => theme.colors.secondary};
`

export const CartItems = styled.div`
    display: flex;
    flex-direction: column;
    gap: 16px;
    margin-bottom: 40px;
`

export const CartItem = styled.div`
    background-color: ${({ theme }) => theme.colors.secondary};
    padding: 8px;
    display: flex;
    gap: 8px;
    position: relative;
`

export const CartItemImage = styled.img`
    width: 80px;
    height: 80px;
    object-fit: cover;
`

export const CartItemInfo = styled.div`
    flex: 1;
    color: ${({ theme }) => theme.colors.primary};
`

export const CartItemTitle = styled.h4`
    font-size: 18px;
    font-weight: 900;
    margin-bottom: 16px;
`

export const CartItemPrice = styled.p`
    font-size: 14px;
`

export const RemoveButton = styled.button`
    position: absolute;
    bottom: 8px;
    right: 8px;
    background: none;
    border: none;
    cursor: pointer;
    font-size: 16px;
`

export const CartTotal = styled.div`
    display: flex;
    justify-content: space-between;
    font-size: 14px;
    font-weight: 700;
    margin-bottom: 16px;
`

export const Button = styled.button`
    width: 100%;
    background-color: ${({ theme }) => theme.colors.secondary};
    color: ${({ theme }) => theme.colors.primary};
    border: none;
    padding: 4px;
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
    margin-bottom: 8px;
`

export const ButtonSecondary = styled.button`
    width: 100%;
    background-color: ${({ theme }) => theme.colors.secondary};
    color: ${({ theme }) => theme.colors.primary};
    border: none;
    padding: 4px;
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
`

export const EmptyCart = styled.p`
    text-align: center;
    font-size: 16px;
`

export const StepTitle = styled.h3`
    font-size: 16px;
    font-weight: 700;
    margin-bottom: 16px;
`

export const Form = styled.div`
    margin-bottom: 24px;
`

export const Label = styled.label`
    font-size: 14px;
    font-weight: 700;
    display: block;
    margin-bottom: 8px;
`

export const Input = styled.input`
    width: 100%;
    padding: 8px;
    border: none;
    background-color: ${({ theme }) => theme.colors.secondary};
    color: ${({ theme }) => theme.colors.primary};
    font-size: 14px;
    margin-bottom: 8px;
`

export const Row = styled.div`
    display: flex;
    gap: 16px;
`

export const InputGroup = styled.div`
    flex: 1;
`

export const ConfirmationText = styled.p`
    font-size: 14px;
    line-height: 22px;
    margin-bottom: 16px;
`

export const MockDataWarning = styled.p`
    font-size: 12px;
    line-height: 18px;
    margin-bottom: 16px;
    padding: 12px;
    background-color: rgba(0, 0, 0, 0.2);
    border-radius: 4px;
    font-style: italic;
`

export const ErrorMessage = styled.span`
    font-size: 12px;
    color: #ffcccc;
    display: block;
    margin-top: -4px;
    margin-bottom: 8px;
`

export const ErrorAlert = styled.div`
    background-color: #ff6b6b;
    color: white;
    padding: 12px;
    margin-bottom: 16px;
    border-radius: 4px;
    font-size: 14px;
    text-align: center;
`

export const LoaderContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 40px 0;
    gap: 16px;

    p {
        font-size: 14px;
    }
`

export const MaskedInputStyled = styled.input`
    width: 100%;
    padding: 8px;
    border: none;
    background-color: ${({ theme }) => theme.colors.secondary};
    color: ${({ theme }) => theme.colors.primary};
    font-size: 14px;
    margin-bottom: 8px;
`
