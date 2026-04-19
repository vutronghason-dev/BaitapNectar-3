// Nếu data.js ở thư mục gốc:
export const PRODUCTS = [
  { id: '1', name: 'Egg Chicken Red', description: '4pcs, Price', price: 1.99, image: require('./assets/egg-red.png') }, // Sửa đường dẫn ở đây
  { id: '2', name: 'Egg Chicken White', description: '180g, Price', price: 1.50, image: require('./assets/egg-white.png') },
  { id: '3', name: 'Egg Pasta', description: '30gm, Price', price: 15.99, image: require('./assets/pasta.png') },
  { id: '4', name: 'Egg Noodles', description: '2L, Price', price: 15.99, image: require('./assets/egg-noodle.png') },
  { id: '5', name: 'Mayonnais Eggless', description: '300g, Price', price: 4.99, image: require('./assets/Mayonnaise.png') },
  { id: '6', name: 'Egg Noodles', description: '330ml, Price', price: 4.99, image: require('./assets/noodle.png') },
];

export const CART_ITEMS = [
  { id: 'c1', name: 'Bell Pepper Red', description: '1kg, Price', price: 4.99, qty: 1, image: require('./assets/pepper.png') },
  { id: 'c2', name: 'Egg Chicken Red', description: '4pcs, Price', price: 1.99, qty: 1, image:require('./assets/egg-red.png') },
  { id: 'c3', name: 'Organic Bananas', description: '12kg, Price', price: 3.00, qty: 1, image: require('./assets/banana.png') },
  { id: 'c4', name: 'Ginger', description: '250gm, Price', price: 2.99, qty: 1, image: require('./assets/ginger.png') },
];

export const FAVOURITE_ITEMS = [
  { id: 'f1', name: 'Sprite Can', description: '325ml, Price', price: 1.50, image: require('./assets/sprite.png') },
  { id: 'f2', name: 'Diet Coke', description: '355ml, Price', price: 1.99, image: require('./assets/coke.png') },
  { id: 'f3', name: 'Apple & Grape Juice', description: '2L, Price', price: 15.50, image: require('./assets/apple_juice.png') },
  { id: 'f4', name: 'Coca Cola Can', description: '325ml, Price', price: 4.99, image: require('./assets/coca.png') },
  { id: 'f5', name: 'Pepsi Can', description: '330ml, Price', price: 4.99, image: require('./assets/pepsi.png') },
];