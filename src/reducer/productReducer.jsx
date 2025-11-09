export const initialState = {
  products: [
    { id: 0, title: "Сумка", price: 688, description: "Якісна шкіряна сумка." },
    { id: 1, title: "Барсетка", price: 800, description: "Стильна чоловіча барсетка." },
    { id: 2, title: "Саквояж", price: 1800, description: "Великий саквояж для подорожей." },
    { id: 3, title: "Рюкзак", price: 1200, description: "Міський рюкзак для щоденного використання." },
    { id: 4, title: "Портфель", price: 950, description: "Елегантний портфель для роботи." },
    { id: 5, title: "Клатч", price: 450, description: "Маленький клатч для вечірніх виходів." },
    { id: 6, title: "Тримач для ноутбука", price: 300, description: "Зручний і компактний тримач." },
    { id: 7, title: "Спортивна сумка", price: 700, description: "Ідеальна для тренувань та подорожей." },
    { id: 8, title: "Гаманець", price: 350, description: "Класичний шкіряний гаманець." },
    { id: 9, title: "Сумка через плече", price: 600, description: "Легка сумка через плече для щоденного використання." },
    { id: 10, title: "Туристичний рюкзак", price: 2200, description: "Великий рюкзак для подорожей та походів." },
    { id: 11, title: "Дорожня сумка", price: 1500, description: "Міцна сумка для тривалих поїздок." },
    { id: 12, title: "Органайзер для документів", price: 400, description: "Зручний органайзер для паперів та документів." },
    { id: 13, title: "Сумка для фотоапарата", price: 1300, description: "Безпечна та стильна сумка для камери." },
    { id: 14, title: "Сумка для планшета", price: 550, description: "Легка та зручна сумка для планшета." },
    { id: 15, title: "Сумка-шопер", price: 300, description: "Практична сумка для покупок та повсякденного використання." },
    { id: 16, title: "Поясна сумка", price: 500, description: "Компактна та стильна сумка на пояс." },
    { id: 17, title: "Сумка для подорожей", price: 1800, description: "Велика сумка для тривалих поїздок." },
    { id: 18, title: "Ділова сумка", price: 1600, description: "Елегантна сумка для роботи та зустрічей." },
    { id: 19, title: "Еко-сумка", price: 250, description: "Легка та екологічна сумка для повсякденного використання." },
    { id: 20, title: "Міні-рюкзак", price: 700, description: "Маленький рюкзак для прогулянок та подорожей." }
  ]
};

export function productReducer(state, action) {
  switch (action.type) {
    
    case "ADD_PRODUCT":
      const newProduct = {
        ...action.payload,
        id: Date.now() 
      };
      return {
        ...state,
        products: [...state.products, newProduct]
      };

    case "DELETE_PRODUCT":
      return {
        ...state,
        products: state.products.filter(
          (product) => product.id !== action.payload.id
        )
      };

    case "EDIT_PRODUCT":
      return {
        ...state,
        products: state.products.map((product) =>
          product.id === action.payload.id ? action.payload : product
        )
      };

    default:
      return state;
  }
}