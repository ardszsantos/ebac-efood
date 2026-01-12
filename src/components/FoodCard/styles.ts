import styled from 'styled-components'
import { Link } from 'react-router-dom'

export const CardBox = styled(Link)`
    width: 472px;
    max-width: 100%;
    text-decoration: none;
    display: block;
`

export const ImageContainer = styled.div`
    position: relative;
`

export const CardImage = styled.img`
    display: block;
    width: 100%;
    height: 217px;
    object-fit: cover;
`

export const TagsContainer = styled.div`
    position: absolute;
    top: 16px;
    right: 16px;
    display: flex;
    gap: 8px;
`

export const Tag = styled.span`
    background-color: ${({ theme }) => theme.colors.primary};
    color: #fff;
    padding: 6px 4px;
    font-size: 12px;
    font-weight: 700;
`

export const TextContent = styled.div`
    color: ${({ theme }) => theme.colors.primary};
    border: 1px solid ${({ theme }) => theme.colors.primary};
    border-top: none;
    padding: 8px;

    `

export const UpperInfo = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 16px
`

export const Title = styled.h1`
    font-size: 18px;
    font-weight: 700px
`

export const Rating = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    
`

export const RatingText = styled.p`
    font-size: 18px;
    font-weight: 700;
    font-style: bold; 
`

export const StarIcon = styled.img`
    width: 21px;
    height: 20px
`

export const Description = styled.div`
    font-size: 14px;
    line-height: 22px;
    font-weight: 400;
    padding-bottom: 16px;
`

export const DescriptionText = styled.p``

export const Button = styled.button`
    padding: 4px 6px;
    border: none;
    color: #fff;
    font-size: 14px;
    font-weight 700;
    font-style: bold;
    background-color: ${({ theme }) => theme.colors.primary}    
`
