import { food1, food2, pizza } from '../assets'


//Tipos para facilitar o uso da API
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

const sushiProducts: Product[] = [
    {
        id: 1,
        img: food2,
        title: 'Sushi Especial',
        description: 'Combinado de sushis frescos com peixes selecionados, arroz temperado e alga nori crocante. Uma explosão de sabor japonês!',
        fullDescription: 'Nosso Sushi Especial é preparado com os mais frescos ingredientes da culinária japonesa. Cada peça é cuidadosamente montada com arroz japonês temperado com vinagre de arroz, coberto com fatias generosas de salmão, atum e peixe branco de primeira qualidade. Acompanha wasabi fresco, gengibre em conserva e molho shoyu artesanal. Uma experiência gastronômica autêntica que transporta você diretamente para o Japão.',
        serving: 'Serve: de 2 a 3 pessoas',
        price: 59.90
    },
    {
        id: 2,
        img: food2,
        title: 'Sushi Especial',
        description: 'Combinado de sushis frescos com peixes selecionados, arroz temperado e alga nori crocante. Uma explosão de sabor japonês!',
        fullDescription: 'Nosso Sushi Especial é preparado com os mais frescos ingredientes da culinária japonesa. Cada peça é cuidadosamente montada com arroz japonês temperado com vinagre de arroz, coberto com fatias generosas de salmão, atum e peixe branco de primeira qualidade. Acompanha wasabi fresco, gengibre em conserva e molho shoyu artesanal. Uma experiência gastronômica autêntica que transporta você diretamente para o Japão.',
        serving: 'Serve: de 2 a 3 pessoas',
        price: 59.90
    },
    {
        id: 3,
        img: food2,
        title: 'Sushi Especial',
        description: 'Combinado de sushis frescos com peixes selecionados, arroz temperado e alga nori crocante. Uma explosão de sabor japonês!',
        fullDescription: 'Nosso Sushi Especial é preparado com os mais frescos ingredientes da culinária japonesa. Cada peça é cuidadosamente montada com arroz japonês temperado com vinagre de arroz, coberto com fatias generosas de salmão, atum e peixe branco de primeira qualidade. Acompanha wasabi fresco, gengibre em conserva e molho shoyu artesanal. Uma experiência gastronômica autêntica que transporta você diretamente para o Japão.',
        serving: 'Serve: de 2 a 3 pessoas',
        price: 59.90
    },
    {
        id: 4,
        img: food2,
        title: 'Sushi Especial',
        description: 'Combinado de sushis frescos com peixes selecionados, arroz temperado e alga nori crocante. Uma explosão de sabor japonês!',
        fullDescription: 'Nosso Sushi Especial é preparado com os mais frescos ingredientes da culinária japonesa. Cada peça é cuidadosamente montada com arroz japonês temperado com vinagre de arroz, coberto com fatias generosas de salmão, atum e peixe branco de primeira qualidade. Acompanha wasabi fresco, gengibre em conserva e molho shoyu artesanal. Uma experiência gastronômica autêntica que transporta você diretamente para o Japão.',
        serving: 'Serve: de 2 a 3 pessoas',
        price: 59.90
    },
    {
        id: 5,
        img: food2,
        title: 'Sushi Especial',
        description: 'Combinado de sushis frescos com peixes selecionados, arroz temperado e alga nori crocante. Uma explosão de sabor japonês!',
        fullDescription: 'Nosso Sushi Especial é preparado com os mais frescos ingredientes da culinária japonesa. Cada peça é cuidadosamente montada com arroz japonês temperado com vinagre de arroz, coberto com fatias generosas de salmão, atum e peixe branco de primeira qualidade. Acompanha wasabi fresco, gengibre em conserva e molho shoyu artesanal. Uma experiência gastronômica autêntica que transporta você diretamente para o Japão.',
        serving: 'Serve: de 2 a 3 pessoas',
        price: 59.90
    },
    {
        id: 6,
        img: food2,
        title: 'Sushi Especial',
        description: 'Combinado de sushis frescos com peixes selecionados, arroz temperado e alga nori crocante. Uma explosão de sabor japonês!',
        fullDescription: 'Nosso Sushi Especial é preparado com os mais frescos ingredientes da culinária japonesa. Cada peça é cuidadosamente montada com arroz japonês temperado com vinagre de arroz, coberto com fatias generosas de salmão, atum e peixe branco de primeira qualidade. Acompanha wasabi fresco, gengibre em conserva e molho shoyu artesanal. Uma experiência gastronômica autêntica que transporta você diretamente para o Japão.',
        serving: 'Serve: de 2 a 3 pessoas',
        price: 59.90
    }
]

const pizzaProducts: Product[] = [
    {
        id: 1,
        img: pizza,
        title: 'Pizza Marguerita',
        description: 'A clássica Marguerita: molho de tomate suculento, mussarela derretida, manjericão fresco e um toque de azeite. Sabor e simplicidade!',
        fullDescription: 'A pizza Marguerita é uma pizza clássica da culinária italiana, reconhecida por sua simplicidade e sabor inigualável. Ela é feita com uma base de massa fina e crocante, coberta com molho de tomate fresco, queijo mussarela de alta qualidade, manjericão fresco e azeite de oliva extra-virgem. A combinação de sabores é perfeita: com o molho de tomate suculento e ligeiramente ácido, o queijo derretido e cremoso e as folhas de manjericão frescas, que adicionam um toque de sabor herbáceo. É uma pizza simples, mas deliciosa, que agrada a todos os paladares e é uma ótima opção para qualquer ocasião.',
        serving: 'Serve: de 2 a 3 pessoas',
        price: 60.90
    },
    {
        id: 2,
        img: pizza,
        title: 'Pizza Marguerita',
        description: 'A clássica Marguerita: molho de tomate suculento, mussarela derretida, manjericão fresco e um toque de azeite. Sabor e simplicidade!',
        fullDescription: 'A pizza Marguerita é uma pizza clássica da culinária italiana, reconhecida por sua simplicidade e sabor inigualável. Ela é feita com uma base de massa fina e crocante, coberta com molho de tomate fresco, queijo mussarela de alta qualidade, manjericão fresco e azeite de oliva extra-virgem. A combinação de sabores é perfeita: com o molho de tomate suculento e ligeiramente ácido, o queijo derretido e cremoso e as folhas de manjericão frescas, que adicionam um toque de sabor herbáceo. É uma pizza simples, mas deliciosa, que agrada a todos os paladares e é uma ótima opção para qualquer ocasião.',
        serving: 'Serve: de 2 a 3 pessoas',
        price: 60.90
    },
    {
        id: 3,
        img: pizza,
        title: 'Pizza Marguerita',
        description: 'A clássica Marguerita: molho de tomate suculento, mussarela derretida, manjericão fresco e um toque de azeite. Sabor e simplicidade!',
        fullDescription: 'A pizza Marguerita é uma pizza clássica da culinária italiana, reconhecida por sua simplicidade e sabor inigualável. Ela é feita com uma base de massa fina e crocante, coberta com molho de tomate fresco, queijo mussarela de alta qualidade, manjericão fresco e azeite de oliva extra-virgem. A combinação de sabores é perfeita: com o molho de tomate suculento e ligeiramente ácido, o queijo derretido e cremoso e as folhas de manjericão frescas, que adicionam um toque de sabor herbáceo. É uma pizza simples, mas deliciosa, que agrada a todos os paladares e é uma ótima opção para qualquer ocasião.',
        serving: 'Serve: de 2 a 3 pessoas',
        price: 60.90
    },
    {
        id: 4,
        img: pizza,
        title: 'Pizza Marguerita',
        description: 'A clássica Marguerita: molho de tomate suculento, mussarela derretida, manjericão fresco e um toque de azeite. Sabor e simplicidade!',
        fullDescription: 'A pizza Marguerita é uma pizza clássica da culinária italiana, reconhecida por sua simplicidade e sabor inigualável. Ela é feita com uma base de massa fina e crocante, coberta com molho de tomate fresco, queijo mussarela de alta qualidade, manjericão fresco e azeite de oliva extra-virgem. A combinação de sabores é perfeita: com o molho de tomate suculento e ligeiramente ácido, o queijo derretido e cremoso e as folhas de manjericão frescas, que adicionam um toque de sabor herbáceo. É uma pizza simples, mas deliciosa, que agrada a todos os paladares e é uma ótima opção para qualquer ocasião.',
        serving: 'Serve: de 2 a 3 pessoas',
        price: 60.90
    },
    {
        id: 5,
        img: pizza,
        title: 'Pizza Marguerita',
        description: 'A clássica Marguerita: molho de tomate suculento, mussarela derretida, manjericão fresco e um toque de azeite. Sabor e simplicidade!',
        fullDescription: 'A pizza Marguerita é uma pizza clássica da culinária italiana, reconhecida por sua simplicidade e sabor inigualável. Ela é feita com uma base de massa fina e crocante, coberta com molho de tomate fresco, queijo mussarela de alta qualidade, manjericão fresco e azeite de oliva extra-virgem. A combinação de sabores é perfeita: com o molho de tomate suculento e ligeiramente ácido, o queijo derretido e cremoso e as folhas de manjericão frescas, que adicionam um toque de sabor herbáceo. É uma pizza simples, mas deliciosa, que agrada a todos os paladares e é uma ótima opção para qualquer ocasião.',
        serving: 'Serve: de 2 a 3 pessoas',
        price: 60.90
    },
    {
        id: 6,
        img: pizza,
        title: 'Pizza Marguerita',
        description: 'A clássica Marguerita: molho de tomate suculento, mussarela derretida, manjericão fresco e um toque de azeite. Sabor e simplicidade!',
        fullDescription: 'A pizza Marguerita é uma pizza clássica da culinária italiana, reconhecida por sua simplicidade e sabor inigualável. Ela é feita com uma base de massa fina e crocante, coberta com molho de tomate fresco, queijo mussarela de alta qualidade, manjericão fresco e azeite de oliva extra-virgem. A combinação de sabores é perfeita: com o molho de tomate suculento e ligeiramente ácido, o queijo derretido e cremoso e as folhas de manjericão frescas, que adicionam um toque de sabor herbáceo. É uma pizza simples, mas deliciosa, que agrada a todos os paladares e é uma ótima opção para qualquer ocasião.',
        serving: 'Serve: de 2 a 3 pessoas',
        price: 60.90
    }
]

export const restaurantsData: Restaurant[] = [
    {
        id: 1,
        img: food2,
        title: 'Hioki Sushi',
        description: 'Peça já o melhor da culinária japonesa no conforto da sua casa! Sushis frescos, sashimis deliciosos e pratos quentes irresistíveis. Entrega rápida, embalagens cuidadosas e qualidade garantida. Experimente o Japão sem sair do lar com nosso delivery!',
        rating: '4.9',
        tags: ['Japonesa', 'Destaque da semana'],
        products: sushiProducts
    },
    {
        id: 2,
        img: food1,
        title: 'La Dolce Vita Trattoria',
        description: 'A La Dolce Vita Trattoria leva a autêntica cozinha italiana até você! Desfrute de massas caseiras, pizzas deliciosas e risotos incríveis, tudo no conforto do seu lar. Entrega rápida, pratos bem embalados e sabor inesquecível. Peça já!',
        rating: '4.6',
        tags: ['Italiana'],
        products: pizzaProducts
    },
    {
        id: 3,
        img: food1,
        title: 'La Dolce Vita Trattoria',
        description: 'A La Dolce Vita Trattoria leva a autêntica cozinha italiana até você! Desfrute de massas caseiras, pizzas deliciosas e risotos incríveis, tudo no conforto do seu lar. Entrega rápida, pratos bem embalados e sabor inesquecível. Peça já!',
        rating: '4.6',
        tags: ['Italiana'],
        products: pizzaProducts
    },
    {
        id: 4,
        img: food1,
        title: 'La Dolce Vita Trattoria',
        description: 'A La Dolce Vita Trattoria leva a autêntica cozinha italiana até você! Desfrute de massas caseiras, pizzas deliciosas e risotos incríveis, tudo no conforto do seu lar. Entrega rápida, pratos bem embalados e sabor inesquecível. Peça já!',
        rating: '4.6',
        tags: ['Italiana'],
        products: pizzaProducts
    },
    {
        id: 5,
        img: food1,
        title: 'La Dolce Vita Trattoria',
        description: 'A La Dolce Vita Trattoria leva a autêntica cozinha italiana até você! Desfrute de massas caseiras, pizzas deliciosas e risotos incríveis, tudo no conforto do seu lar. Entrega rápida, pratos bem embalados e sabor inesquecível. Peça já!',
        rating: '4.6',
        tags: ['Italiana'],
        products: pizzaProducts
    },
    {
        id: 6,
        img: food1,
        title: 'La Dolce Vita Trattoria',
        description: 'A La Dolce Vita Trattoria leva a autêntica cozinha italiana até você! Desfrute de massas caseiras, pizzas deliciosas e risotos incríveis, tudo no conforto do seu lar. Entrega rápida, pratos bem embalados e sabor inesquecível. Peça já!',
        rating: '4.6',
        tags: ['Italiana'],
        products: pizzaProducts
    }
]

export const loadRestaurants = (): Restaurant[] => {
    return restaurantsData
}

export const getRestaurantById = (id: number): Restaurant | undefined => {
    return restaurantsData.find(r => r.id === id)
}
