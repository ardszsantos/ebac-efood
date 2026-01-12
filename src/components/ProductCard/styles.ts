import styled from 'styled-components'

export const Card = styled.div`
    background-color: ${({ theme }) => theme.colors.primary};
    width: 320px;
`

export const CardImage = styled.img`
    width: 100%;
    height: 167px;
    object-fit: cover;
    display: block;
`

export const CardContent = styled.div`
    padding: 8px;
    color: ${({ theme }) => theme.colors.secondary};
`

export const Title = styled.h3`
    font-size: 16px;
    font-weight: 900;
    margin-bottom: 8px;
`

export const Description = styled.p`
    font-size: 14px;
    line-height: 22px;
    margin-bottom: 8px;
`

export const Button = styled.button`
    background-color: ${({ theme }) => theme.colors.secondary};
    color: ${({ theme }) => theme.colors.primary};
    border: none;
    padding: 4px 6px;
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
    width: 100%;
`
