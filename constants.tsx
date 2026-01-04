
import { MenuCategory, Testimonial, BlogPost } from './types';

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Celebrated our anniversary at Grace, and it was absolutely magical. The staff went above and beyond to make us feel special. Every dish was nothing short of perfection. It's clear that every dish is crafted with passion and care. Thank you, Grace!",
    author: "Sarah Patel",
    source: "Google Reviews"
  },
  {
    quote: "As a frequent traveler, I've had the privilege of dining at top restaurants around the world. Grace stands out as a true culinary house. The combination of flavors, the elegant presentation, and the impeccable service create an unforgettable experience.",
    author: "David Smith",
    source: "Google Reviews"
  },
  {
    quote: "Dining at Grace was a true sensory experience. From the moment we walked in, we were greeted with warmth and elegance. Every dish was a work of art, bursting with flavor and beautifully presented. We'll definitely be back!",
    author: "Emily Turner",
    source: "Google Reviews"
  }
];

export const MENU_DATA: MenuCategory[] = [
  {
    title: "Appetizers",
    items: [
      {
        name: "Crispy Calamari",
        description: "Tender calamari rings lightly breaded and fried to a golden crisp, served with marinara sauce and lemon wedges.",
        price: "12.99",
        image: "https://picsum.photos/seed/calamari/400/300"
      },
      {
        name: "Caprese Bruschetta",
        description: "Slices of toasted baguette topped with fresh mozzarella, cherry tomatoes, basil, and balsamic glaze.",
        price: "10.99",
        image: "https://picsum.photos/seed/bruschetta/400/300"
      },
      {
        name: "Truffle Parmesan Fries",
        description: "Crispy fries tossed with grated Parmesan cheese and drizzled with truffle oil, served with aioli dipping sauce.",
        price: "9.99",
        image: "https://picsum.photos/seed/fries/400/300"
      }
    ]
  },
  {
    title: "Salads",
    items: [
      {
        name: "Classic Caesar Salad",
        description: "Crisp romaine lettuce tossed with garlic croutons, shaved Parmesan cheese, and Caesar dressing.",
        price: "11.99",
        image: "https://picsum.photos/seed/caesar/400/300"
      },
      {
        name: "Summer Berry Salad",
        description: "Mixed greens with fresh strawberries, blueberries, goat cheese crumbles, candied pecans, and raspberry vinaigrette.",
        price: "13.99",
        image: "https://picsum.photos/seed/berrysalad/400/300"
      },
      {
        name: "Mediterranean Quinoa Salad",
        description: "Tri-color quinoa mixed with cucumber, cherry tomatoes, Kalamata olives, feta cheese, and lemon-herb dressing.",
        price: "12.99",
        image: "https://picsum.photos/seed/quinoa/400/300"
      }
    ]
  },
  {
    title: "Entrees",
    items: [
      {
        name: "Grilled Salmon",
        description: "Fresh Atlantic salmon fillet grilled to perfection, served with lemon-dill sauce and roasted asparagus.",
        price: "24.99",
        image: "https://picsum.photos/seed/salmon/400/300"
      },
      {
        name: "Filet Mignon",
        description: "8 oz. USDA Prime beef filet grilled to your preference, accompanied by mashed potatoes and sautéed spinach.",
        price: "32.99",
        image: "https://picsum.photos/seed/filet/400/300"
      },
      {
        name: "Chicken Marsala",
        description: "Sautéed chicken breast smothered in a rich Marsala wine sauce with mushrooms, served over creamy mashed potatoes.",
        price: "19.99",
        image: "https://picsum.photos/seed/marsala/400/300"
      }
    ]
  },
  {
    title: "Sides",
    items: [
      {
        name: "Garlic Parmesan Mashed Potatoes",
        description: "Creamy mashed potatoes infused with roasted garlic and Parmesan cheese.",
        price: "6.99",
        image: "https://picsum.photos/seed/mashed/400/300"
      },
      {
        name: "Grilled Asparagus",
        description: "Fresh asparagus spears lightly seasoned and grilled to perfection.",
        price: "7.99",
        image: "https://picsum.photos/seed/asparagus/400/300"
      },
      {
        name: "Truffle Mac and Cheese",
        description: "Cavatappi pasta tossed in a creamy cheese sauce infused with truffle oil, topped with breadcrumbs.",
        price: "8.99",
        image: "https://picsum.photos/seed/mac/400/300"
      }
    ]
  },
  {
    title: "Desserts",
    items: [
      {
        name: "Chocolate Lava Cake",
        description: "Warm chocolate cake with a molten chocolate center, served with vanilla bean ice cream and raspberry coulis.",
        price: "9.99",
        image: "https://picsum.photos/seed/lavacake/400/300"
      },
      {
        name: "Crème Brûlée",
        description: "Classic French dessert featuring creamy vanilla custard topped with a caramelized sugar crust.",
        price: "8.99",
        image: "https://picsum.photos/seed/creme/400/300"
      },
      {
        name: "Tiramisu",
        description: "Layers of espresso-soaked ladyfingers and mascarpone cream, dusted with cocoa powder.",
        price: "10.99",
        image: "https://picsum.photos/seed/tiramisu/400/300"
      }
    ]
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    date: "Feb 23, 2024",
    title: "The History of Fine Dining: From Ancient Feasts to Modern Gastronomy",
    excerpt: "We delve into the rich history of fine dining, tracing its evolution from ancient banquet halls to the Michelin-starred restaurants of today.",
    image: "https://picsum.photos/seed/hist/400/300"
  },
  {
    date: "Feb 17, 2024",
    title: "The Art of Hosting: Tips for Throwing an Elegant Dinner Party at Home",
    excerpt: "Providing readers with practical tips and advice for hosting a memorable dinner party at home, covering everything from menu selection to guest service.",
    image: "https://picsum.photos/seed/host/400/300"
  },
  {
    date: "Feb 10, 2024",
    title: "Behind the Scenes: A Day in the Life of a Chef at Grace",
    excerpt: "This article would offer readers a behind-the-scenes look at the inner workings of Grace's kitchen, following a chef through a typical day.",
    image: "https://picsum.photos/seed/chef/400/300"
  },
  {
    date: "Feb 03, 2024",
    title: "The Rise of Plant-Based Dining: Navigating the World of Vegan and Vegetarian Cuisine",
    excerpt: "Examining the growing popularity of plant-based dining options, discussing the benefits of vegan and vegetarian diets.",
    image: "https://picsum.photos/seed/vegan/400/300"
  }
];
