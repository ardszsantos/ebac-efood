import styled from 'styled-components'
import { fundo } from '../../assets'

export const FooterContainer = styled.footer`
    background-image: url(${fundo});
    background-repeat: repeat;
    padding: 40px 0;
    text-align: center;
`

export const Logo = styled.div`
    margin-bottom: 32px;

    img {
        height: 58px;
    }
`

export const SocialLinks = styled.div`
    display: flex;
    justify-content: center;
    gap: 8px;
    margin-bottom: 80px;
`

export const SocialIcon = styled.a`
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
`

export const FooterText = styled.p`
    font-size: 10px;
    color: ${({ theme }) => theme.colors.primary};
    line-height: 1.5;
`
