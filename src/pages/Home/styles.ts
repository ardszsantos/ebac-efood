import styled from 'styled-components'
import { fundo } from '../../assets'

export const HeroBanner = styled.div`
    background-image: url(${fundo});
    background-repeat: repeat;
    height: 384px;
    text-align: center;
`

export const Tagline = styled.h1`
    color: ${({ theme }) => theme.colors.primary};
    font-size: 36px;
    font-weight: 900;
    max-width: 540px;
    margin: 0 auto;
    padding-top: 66px;
    line-height: 1.2;
`

export const CardsList = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 32px;
    margin-top: 80px;
    margin-bottom: 120px;
`

export const LoadingText = styled.p`
    color: ${({ theme }) => theme.colors.primary};
    font-size: 18px;
    text-align: center;
    margin: 80px 0;
`
