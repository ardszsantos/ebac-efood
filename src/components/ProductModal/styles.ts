import styled from 'styled-components'

export const Overlay = styled.div`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.8);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 100;
`

export const ModalContent = styled.div`
    background-color: ${({ theme }) => theme.colors.primary};
    max-width: 1024px;
    width: 90%;
    display: flex;
    position: relative;
    padding: 32px;
    gap: 24px;
`

export const CloseButton = styled.button`
    position: absolute;
    top: 8px;
    right: 8px;
    background: none;
    border: none;
    color: ${({ theme }) => theme.colors.white};
    font-size: 16px;
    cursor: pointer;
`

export const ProductImage = styled.img`
    width: 280px;
    height: 280px;
    object-fit: cover;
`

export const ProductInfo = styled.div`
    flex: 1;
    color: ${({ theme }) => theme.colors.white};
`

export const ProductTitle = styled.h2`
    font-size: 18px;
    font-weight: 900;
    margin-bottom: 16px;
`

export const ProductDescription = styled.p`
    font-size: 14px;
    line-height: 22px;
    margin-bottom: 16px;
`

export const ProductServing = styled.p`
    font-size: 14px;
    margin-bottom: 16px;
`

export const AddToCartButton = styled.button`
    background-color: ${({ theme }) => theme.colors.secondary};
    color: ${({ theme }) => theme.colors.primary};
    border: none;
    padding: 4px 8px;
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
`
