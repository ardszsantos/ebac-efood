import styled from 'styled-components'
import { fundo } from '../../assets'

export const HeaderBackground = styled.div`
    background-image: url(${fundo});
    background-repeat: repeat;
`

export const Banner = styled.div`
    height: 280px;
    background-size: cover;
    background-position: center;
    position: relative;

    &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
    }

    .container {
        position: relative;
        z-index: 1;
        height: 100%;
    }
`

export const CategoryText = styled.span`
    color: ${({ theme }) => theme.colors.white};
    font-size: 32px;
    font-weight: 100;
    display: block;
    padding-top: 24px;
`

export const RestaurantName = styled.h1`
    color: ${({ theme }) => theme.colors.white};
    font-size: 32px;
    font-weight: 900;
    position: absolute;
    bottom: 32px;
`

export const ProductsSection = styled.section`
    padding: 56px 0;
`

export const ProductsList = styled.div`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 32px;
`

export const LoadingContainer = styled.div`
    color: ${({ theme }) => theme.colors.primary};
    font-size: 18px;
    text-align: center;
    padding: 80px 0;
`
