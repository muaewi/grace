
export interface MenuItem {
  name: string;
  description: string;
  price: string;
  image: string;
}

export interface MenuCategory {
  title: string;
  items: MenuItem[];
}

export interface Testimonial {
  quote: string;
  author: string;
  source: string;
}

export interface BlogPost {
  date: string;
  title: string;
  excerpt: string;
  image: string;
}
