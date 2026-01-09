import * as S from './styles'

export interface ProductCardProps {
    img: string
    title: string
    description: string
    onClick?: () => void
}

export const ProductCard = ({ img, title, description, onClick }: ProductCardProps) => {
    return (
        <S.Card>
            <S.CardImage src={img} alt={title} />
            <S.CardContent>
                <S.Title>{title}</S.Title>
                <S.Description>{description}</S.Description>
                <S.Button onClick={onClick}>Mais detalhes</S.Button>
            </S.CardContent>
        </S.Card>
    )
}
