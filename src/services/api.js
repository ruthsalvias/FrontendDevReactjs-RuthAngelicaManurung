import axios from 'axios';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

// Fungsi bantuan untuk menghasilkan data tambahan yang tidak ada di JSONPlaceholder
const mapToRestaurant = (user) => {
  const categories = ["Thai", "Seafood", "Japanese", "Italian", "American", "Mexican", "Steakhouses"];
  const prices = ["$", "$$", "$$$", "$$$$"];

  return {
    id: user.id,
    name: user.company.name,
    rating: Math.floor(Math.random() * 3) + 3,
    categories: [categories[user.id % categories.length]],
    price_range: prices[user.id % prices.length],
    isOpen: user.id % 2 === 0,
    photos: [`https://picsum.photos/seed/${user.id}/300/300`],
    address: user.address.city,
    lat: user.address.geo.lat,
    lng: user.address.geo.lng
  };
};

export const fetchRestaurants = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/users`);
    return response.data.map(mapToRestaurant);
  } catch (error) {
    console.error("Error fetching restaurants:", error);
    return [];
  }
};

export const fetchRestaurantById = async (id) => {
  try {
    const [userRes, commentsRes] = await Promise.all([
      axios.get(`${BASE_URL}/users/${id}`),
      axios.get(`${BASE_URL}/comments?postId=${id}`)
    ]);

    const restaurant = mapToRestaurant(userRes.data);

    restaurant.reviews = commentsRes.data.slice(0, 3).map(comment => ({
      id: comment.id,
      name: comment.name.split(' ')[0],
      rating: Math.floor(Math.random() * 2) + 4,
      text: comment.body,
      image: `https://i.pravatar.cc/150?u=${comment.email}`
    }));

    return restaurant;
  } catch (error) {
    console.error("Error fetching restaurant details:", error);
    return null;
  }
};
