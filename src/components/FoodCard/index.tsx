import { star } from "../../assets"
import * as S from "./styles"

export interface FoodCardProps {
    id: number
    img: string
    title: string
    description: string
    rating: string
    tags?: string[]
}

export const FoodCard: React.FC<FoodCardProps> = ({ id, img, title, description, rating, tags }) => {
    return (
        <S.CardBox to={`/restaurante/${id}`}>
            <S.ImageContainer>
                <S.CardImage src={img} />
                {tags && tags.length > 0 && (
                    <S.TagsContainer>
                        {tags.map((tag) => (
                            <S.Tag key={tag}>{tag}</S.Tag>
                        ))}
                    </S.TagsContainer>
                )}
            </S.ImageContainer>
            <S.TextContent>
                    <S.UpperInfo>
                        <S.Title>{title}</S.Title>
                        <S.Rating>
                            <S.RatingText>{rating}</S.RatingText>
                            <S.StarIcon src={star} />
                        </S.Rating>
                    </S.UpperInfo>
                    <S.Description>
                        <S.DescriptionText>
                            {description}
                        </S.DescriptionText>
                    </S.Description>
                    <S.Button>Saiba Mais</S.Button>
            </S.TextContent>
        </S.CardBox>
    )
}
