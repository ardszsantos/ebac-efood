import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { fetchRestaurantById, type Product, type Restaurant } from '../../services/api'
import { Header } from '../../components/Header'
import { Footer } from '../../components/Footer'
import { ProductCard } from '../../components/ProductCard'
import { ProductModal } from '../../components/ProductModal'
import * as S from './styles'

const Perfil = () => {
    const { id } = useParams()
    const [restaurant, setRestaurant] = useState<Restaurant | null>(null)
    const [loading, setLoading] = useState(true)
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

    useEffect(() => {
        const loadRestaurant = async () => {
            try {
                const data = await fetchRestaurantById(Number(id))
                setRestaurant(data || null)
            } catch (error) {
                console.error('Erro ao carregar restaurante:', error)
            } finally {
                setLoading(false)
            }
        }
        loadRestaurant()
    }, [id])

    if (loading) {
        return (
            <>
                <S.HeaderBackground>
                    <Header showRestaurantLink />
                </S.HeaderBackground>
                <S.LoadingContainer>Carregando...</S.LoadingContainer>
                <Footer />
            </>
        )
    }

    if (!restaurant) {
        return <div>Restaurante não encontrado</div>
    }

    return (
        <>
            <S.HeaderBackground>
                <Header showRestaurantLink />
            </S.HeaderBackground>
            <S.Banner style={{ backgroundImage: `url(${restaurant.img})` }}>
                <div className="container">
                    <S.CategoryText>{restaurant.tags[0]}</S.CategoryText>
                    <S.RestaurantName>{restaurant.title}</S.RestaurantName>
                </div>
            </S.Banner>
            <S.ProductsSection>
                <div className="container">
                    <S.ProductsList>
                        {restaurant.products.map((product) => (
                            <ProductCard
                                key={product.id}
                                img={product.img}
                                title={product.title}
                                description={product.description}
                                onClick={() => setSelectedProduct(product)}
                            />
                        ))}
                    </S.ProductsList>
                </div>
            </S.ProductsSection>
            <Footer />
            {selectedProduct && (
                <ProductModal
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                />
            )}
        </>
    )
}

export default Perfil
