const API_URL = 'https://api-ebac.vercel.app/api/efood/restaurantes'

// Tipos da API
export interface ApiMenuItem {
    id: number
    foto: string
    nome: string
    descricao: string
    porcao: string
    preco: number
}

export interface ApiRestaurant {
    id: number
    titulo: string
    destacado: boolean
    tipo: string
    avaliacao: number
    descricao: string
    capa: string
    cardapio: ApiMenuItem[]
}

// Tipos adaptados para a aplicação
export interface Product {
    id: number
    img: string
    title: string
    description: string
    fullDescription: string
    serving: string
    price: number
}

export interface Restaurant {
    id: number
    img: string
    title: string
    description: string
    rating: string
    tags: string[]
    products: Product[]
}

// Função para mapear item do menu da API para o formato do app
const mapMenuItem = (item: ApiMenuItem): Product => ({
    id: item.id,
    img: item.foto,
    title: item.nome,
    description: item.descricao.length > 150
        ? item.descricao.substring(0, 150) + '...'
        : item.descricao,
    fullDescription: item.descricao,
    serving: `Serve: ${item.porcao}`,
    price: item.preco
})

// Função para mapear restaurante da API para o formato do app
const mapRestaurant = (restaurant: ApiRestaurant): Restaurant => {
    const tags: string[] = [restaurant.tipo]
    if (restaurant.destacado) {
        tags.push('Destaque da semana')
    }

    return {
        id: restaurant.id,
        img: restaurant.capa,
        title: restaurant.titulo,
        description: restaurant.descricao,
        rating: restaurant.avaliacao.toString(),
        tags,
        products: restaurant.cardapio.map(mapMenuItem)
    }
}

// Buscar todos os restaurantes
export const fetchRestaurants = async (): Promise<Restaurant[]> => {
    const response = await fetch(API_URL)
    if (!response.ok) {
        throw new Error('Erro ao buscar restaurantes')
    }
    const data: ApiRestaurant[] = await response.json()
    return data.map(mapRestaurant)
}

// Buscar restaurante por ID
export const fetchRestaurantById = async (id: number): Promise<Restaurant | undefined> => {
    const restaurants = await fetchRestaurants()
    return restaurants.find(r => r.id === id)
}

// Tipos para o checkout
export interface CheckoutPayload {
    products: { id: number; price: number }[]
    delivery: {
        receiver: string
        address: {
            description: string
            city: string
            zipCode: string
            number: number
            complement: string
        }
    }
    payment: {
        card: {
            name: string
            number: string
            code: number
            expires: {
                month: number
                year: number
            }
        }
    }
}

export interface CheckoutResponse {
    orderId: string
}

// Enviar pedido para checkout
export const submitCheckout = async (payload: CheckoutPayload): Promise<CheckoutResponse> => {
    const response = await fetch('https://api-ebac.vercel.app/api/efood/checkout', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
    })

    if (!response.ok) {
        throw new Error('Erro ao processar pedido')
    }

    return response.json()
}
