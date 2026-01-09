import styled from 'styled-components'
import { Link } from 'react-router-dom'

export const HeaderContainer = styled.header`
    padding: 24px 0;
`

export const HeaderContent = styled.div<{ $centered?: boolean }>`
    max-width: 1024px;
    margin: 0 auto;
    display: flex;
    justify-content: ${({ $centered }) => $centered ? 'center' : 'space-between'};
    align-items: center;
`

export const Logo = styled(Link)`
    text-decoration: none;

    img {
        height: 58px;
    }
`

export const NavLink = styled(Link)`
    font-size: 18px;
    font-weight: 900;
    color: ${({ theme }) => theme.colors.primary};
    text-decoration: none;
`

export const CartInfo = styled.span`
    font-size: 18px;
    font-weight: 900;
    color: ${({ theme }) => theme.colors.primary};
    cursor: pointer;
`
