import { useEffect, useState } from "react"
import { FoodCard } from "../../components/FoodCard"
import { Header } from "../../components/Header"
import { Footer } from "../../components/Footer"
import { fetchRestaurants, type Restaurant } from "../../services/api"
import * as S from "./styles"

const Home = () => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchRestaurants()
        setRestaurants(data)
      } catch (error) {
        console.error('Erro ao carregar restaurantes:', error)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  return (
    <>
      <S.HeroBanner>
        <Header />
        <S.Tagline>
          Viva experiências gastronômicas no conforto da sua casa
        </S.Tagline>
      </S.HeroBanner>
      <div className="container">
        {loading ? (
          <S.LoadingText>Carregando...</S.LoadingText>
        ) : (
          <S.CardsList>
            {restaurants.map((restaurant) => (
              <FoodCard
                key={restaurant.id}
                id={restaurant.id}
                img={restaurant.img}
                title={restaurant.title}
                description={restaurant.description}
                rating={restaurant.rating}
                tags={restaurant.tags}
              />
            ))}
          </S.CardsList>
        )}
      </div>
      <Footer />
    </>
  )
}

export default Home
