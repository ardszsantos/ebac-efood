import { logo } from '../../assets'
import * as S from './styles'

interface FooterProps {
    className?: string
}

export const Footer = ({ className }: FooterProps) => {
    return (
        <S.FooterContainer className={className}>
            <S.Logo>
                <img src={logo} alt="efood" />
            </S.Logo>
            <S.SocialLinks>
                <S.SocialIcon href="#" target="_blank">
                    <img src="https://img.icons8.com/ios-filled/24/E66767/instagram-new.png" alt="Instagram" />
                </S.SocialIcon>
                <S.SocialIcon href="#" target="_blank">
                    <img src="https://img.icons8.com/ios-filled/24/E66767/facebook-new.png" alt="Facebook" />
                </S.SocialIcon>
                <S.SocialIcon href="#" target="_blank">
                    <img src="https://img.icons8.com/ios-filled/24/E66767/twitter.png" alt="Twitter" />
                </S.SocialIcon>
            </S.SocialLinks>
            <S.FooterText>
                A efood é uma plataforma para divulgação de estabelecimentos, a responsabilidade pela entrega, qualidade
                <br />
                dos produtos é do estabelecimento contratado.
            </S.FooterText>
        </S.FooterContainer>
    )
}
