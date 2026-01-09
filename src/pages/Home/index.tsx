import { FoodCard } from "../../components/FoodCard"
import { Header } from "../../components/Header"
import { Footer } from "../../components/Footer"
import { loadRestaurants } from "../../data/restaurants"
import * as S from "./styles"

const Home = () => {
  const restaurants = loadRestaurants()

  return (
    <>
      <S.HeroBanner>
        <Header />
        <S.Tagline>
          Viva experiências gastronômicas no conforto da sua casa
        </S.Tagline>
      </S.HeroBanner>
      <div className="container">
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
      </div>
      <Footer />
    </>
  )
}

export default Home
