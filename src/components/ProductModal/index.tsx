import type { Product } from '../../services/api'
import { useAppDispatch } from '../../store/hooks'
import { addItem } from '../../store/cartSlice'
import * as S from './styles'

interface ProductModalProps {
    product: Product
    onClose: () => void
}

export const ProductModal = ({ product, onClose }: ProductModalProps) => {
    const dispatch = useAppDispatch()

    const handleAddToCart = () => {
        dispatch(addItem(product))
        onClose()
    }

    const formatPrice = (price: number) => {
        return `R$ ${price.toFixed(2).replace('.', ',')}`
    }

    return (
        <S.Overlay onClick={onClose}>
            <S.ModalContent onClick={(e) => e.stopPropagation()}>
                <S.CloseButton onClick={onClose}>X</S.CloseButton>
                <S.ProductImage src={product.img} alt={product.title} />
                <S.ProductInfo>
                    <S.ProductTitle>{product.title}</S.ProductTitle>
                    <S.ProductDescription>{product.fullDescription}</S.ProductDescription>
                    <S.ProductServing>{product.serving}</S.ProductServing>
                    <S.AddToCartButton onClick={handleAddToCart}>
                        Adicionar ao carrinho - {formatPrice(product.price)}
                    </S.AddToCartButton>
                </S.ProductInfo>
            </S.ModalContent>
        </S.Overlay>
    )
}
