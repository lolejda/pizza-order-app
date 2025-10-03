import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  Button,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Picker,
  TextInput,
} from 'react-native';



const menuData = [
  {
    id: 1,
    name: 'five variations of cheese pizza',
    price: 13.94,
    category: 'Pizza',
    image:
      'https://core.chachar.cz/wp-content/uploads/2023/04/06-768x768.jpg',
    ingredients: [
      { name: 'Tomato Sauce', price: 2.99 },
      { name: 'Eidam', price: 0.99 },
      { name: 'Cambert', price: 0.49 },
      { name: 'Niva', price: 0.49 },
      { name: 'smoked eidam', price: 1.0 },
      { name: 'emental', price: 2.0 },
      { name: 'ham', price: 1.0 },
    ],
  },
  {
    id: 2,
    name: 'Gourmet Pizza',
    price: 13.49,
    category: 'Pizza',
    image:
      'https://core.chachar.cz/wp-content/uploads/2023/04/13-768x768.jpg',
    ingredients: [
      { name: 'tomato sauce', price: 2.99 },
      { name: 'ham', price: 1.0 },
      { name: 'vysocina', price: 0.49 },
      { name: 'Niva', price: 0.49 },
      { name: 'sausage', price: 2.0 },
      { name: 'garlic', price: 0.2 },
      { name: 'onion', price: 0.5 },
    ],
  },
  {
    id: 3,
    name: 'pupiks chicken cut',
    price: 14.84,
    category: 'Pizza',
    image:
      'https://core.chachar.cz/wp-content/uploads/2023/04/28-768x768.jpg',
    ingredients: [
      { name: 'Tomato sauce', price: 2.99 },
      { name: 'Eidam', price: 0.99 },
      { name: 'Ham', price: 1.0 },
      { name: 'double portion of chicken meat', price: 4.0 },
      { name: 'corn', price: 0.99 },
    ],
  },
  {
    id: 4,
    name: 'Bohumin city',
    price: 12.13,
    image:
      'https://core.chachar.cz/wp-content/uploads/2023/04/39-768x768.jpg',
    category: 'Pizza',
    ingredients: [
      { name: 'Tomato sauce', price: 2.99 },
      { name: 'cream base', price: 2.99 },
      { name: 'triple portions of English bacon', price: 3.0 },
      { name: 'Emental', price: 2.0 },
      { name: 'Garlic', price: 0.2 },
    ],
  },
  {
    id: 5,
    name: 'westis dream',
    price: 14.39,
    category: 'Pizza',
    image:
      'https://core.chachar.cz/wp-content/uploads/2023/04/46-768x768.jpg',
    ingredients: [
      { name: 'cream base', price: 2.99 },
      { name: 'Eidam', price: 0.99 },
      { name: 'chicken meat', price: 2.0 },
      { name: 'Leek', price: 0.15 },
      { name: 'curry', price: 0.25 },
    ],
  },

  {
    id: 7,
    name: 'ham pizza',
    price: 13.04,
    category: 'Pizza',
    image:
      'https://core.chachar.cz/wp-content/uploads/2023/04/46-768x768.jpg',
    ingredients: [
      { name: 'Tomato sauce', price: 2.99 },
      { name: 'Eidam', price: 0.99 },
      { name: 'Ham', price: 1.0 },
    ],
  },
  {
    id: 18,
    name: 'chachars margharita',
    price: 8.53,
    category: 'Pizza',
    image: 'https://core.chachar.cz/wp-content/uploads/2023/04/01-768x768.jpg',
    ingredients: [
      { name: 'Tomato sauce', price: 2.99 },
      { name: 'Eidam', price: 0.99 },
    ],
  },

  {
    id: 19,
    name: 'cottage cheese pizza',
    price: 12.59,
    category: 'Pizza',
    image: 'https://core.chachar.cz/wp-content/uploads/2023/04/04-768x768.jpg',
    ingredients: [
      { name: 'Tomato sauce', price: 2.99 },
      { name: 'Eidam', price: 0.99 },
      { name: 'ham', price: 1.0 },
      { name: 'cottage cheese', price: 1.5 },
    ],
  },

  {
    id: 20,
    name: 'Cheese on cream',
    price: 14.39,
    category: 'Pizza',
    image: 'https://core.chachar.cz/wp-content/uploads/2023/04/05-768x768.jpg',
    ingredients: [
      { name: 'cream base', price: 2.99 },
      { name: 'Eidam', price: 0.99 },
      { name: 'camembert', price: 1.5 },
      { name: 'smoked eidam', price: 1.0 },
      { name: 'emental', price: 2.0 },
    ],
  },
  {
    id: 21,
    name: 'Mushroom',
    price: 12.59,
    category: 'Pizza',
    image: 'https://core.chachar.cz/wp-content/uploads/2023/04/09-768x768.jpg',
    ingredients: [
      { name: 'Tomato sacue', price: 2.99 },
      { name: 'Eidam', price: 0.99 },
      { name: 'ham', price: 1.0 },
      { name: 'Mushroom', price: 1.25 },
    ],
  },

  {
    id: 22,
    name: 'ostrava',
    price: 12.13,
    category: 'Pizza',
    image: 'https://core.chachar.cz/wp-content/uploads/2023/04/10-768x768.jpg',
    ingredients: [
      { name: 'Tomato sauce', price: 2.99 },
      { name: 'Eidam', price: 0.99 },
      { name: 'ham', price: 1.0 },
      { name: 'english bacon', price: 1.0 },
      { name: 'sausage', price: 2.0 },
      { name: 'eggs', price: 1.35 },
      { name: 'goat horns', price: 0.45 },
    ],
  },
  {
    id: 40,
    name: 'five types of salami',
    price: 13.0,
    category: 'Pizza',
    image: 'https://core.chachar.cz/wp-content/uploads/2023/04/11-768x768.jpg',
    ingredients: [
      { name: 'Tomato sauce', price: 2.99 },
      { name: 'Eidam', price: 0.99 },
      { name: 'ham', price: 1.0 },
      { name: 'vysocina', price: 1.25 },
      { name: 'english bacon', price: 1.0 },
      { name: 'sausage', price: 2.0 },
      { name: 'paprika salami', price: 1.1 },
      { name: 'goat horns', price: 0.45 },
    ],
  },
  {
    id: 23,
    name: 'banicek',
    price: 13.9,
    category: 'Pizza',
    image: 'https://core.chachar.cz/wp-content/uploads/2023/04/12-768x768.jpg',
    ingredients: [
      { name: 'Tomato sauce', price: 2.99 },
      { name: 'Eidam', price: 0.99 },
      { name: 'ham', price: 1.0 },
      { name: 'vysocina', price: 1.25 },
      { name: 'corn', price: 0.99 },
      { name: 'chilli', price: 0.65 },
      { name: 'smoked eidam', price: 1.0 },
      { name: 'paprika', price: 0.75 },
    ],
  },

  {
    id: 24,
    name: 'englishman',
    price: 12.55,
    category: 'Pizza',
    image: 'https://core.chachar.cz/wp-content/uploads/2023/04/14-768x768.jpg',
    ingredients: [
      { name: 'Tomato sauce', price: 2.99 },
      { name: 'Eidam', price: 0.99 },
      { name: 'English bacon', price: 1.0 },
      { name: 'Onion', price: 0.5 },
      { name: 'Garlic', price: 0.2 },
    ],
  },

  {
    id: 25,
    name: 'three pigs',
    price: 13.0,
    category: 'Pizza',
    image: 'https://core.chachar.cz/wp-content/uploads/2023/04/15-768x768.jpg',
    ingredients: [
      { name: 'Tomato sauce', price: 2.99 },
      { name: 'Eidam', price: 0.99 },
      { name: 'pulled pork', price: 2.5 },
      { name: 'ham', price: 1.0 },
      { name: 'english bacon', price: 1.0 },
      { name: 'paprika', price: 0.75 },
      { name: 'onion', price: 0.5 },
      { name: 'garlic', price: 0.2 },
    ],
  },

  {
    id: 26,
    name: 'chicken delicacy',
    price: 13.9,
    category: 'Pizza',
    image: 'https://core.chachar.cz/wp-content/uploads/2023/04/16-768x768.jpg',
    ingredients: [
      { name: 'Tomato sauce', price: 2.99 },
      { name: 'Eidam', price: 1.0 },
      { name: 'Ham', price: 1.0 },
      { name: 'Chicken meat', price: 2.0 },
      { name: 'Tomato', price: 1.15 },
      { name: 'emental', price: 1.2 },
      { name: 'olives', price: 0.1 },
    ],
  },

  {
    id: 27,
    name: 'bbq',
    price: 13.0,
    category: 'Pizza',
    image: 'https://core.chachar.cz/wp-content/uploads/2023/04/18-768x768.jpg',
    ingredients: [
      { name: 'Tomato sauce', price: 2.99 },
      { name: 'garlic', price: 0.2 },
      { name: 'Eidam', price: 1.0 },
      { name: 'English bacon', price: 1.0 },
      { name: 'Tomato', price: 1.15 },
      { name: 'Corn', price: 0.99 },
      { name: 'pork tenderloin', price: 3.0 },
      { name: 'onion', price: 0.5 },
      { name: 'bbq sauce', price: 2.99 },
    ],
  },

  {
    id: 28,
    name: 'hawaii',
    price: 12.1,
    category: 'Pizza',
    image: 'https://core.chachar.cz/wp-content/uploads/2023/04/20-768x768.jpg',
    ingredients: [
      { name: 'Tomato sauce', price: 2.99 },
      { name: 'Eidam', price: 1.0 },
      { name: 'Ham', price: 1.0 },
      { name: 'Pineapple', price: 0.65 },
    ],
  },

  {
    id: 29,
    name: 'twentytwo',
    price: 13.0,
    category: 'Pizza',
    image: 'https://core.chachar.cz/wp-content/uploads/2023/04/22-768x768.jpg',
    ingredients: [
      { name: 'Tomato sauce', price: 2.99 },
      { name: 'Eidam', price: 1.0 },
      { name: 'Ham', price: 1.0 },
      { name: 'Camembert', price: 1.5 },
      { name: 'Corn', price: 0.99 },
    ],
  },

  {
    id: 30,
    name: 'lajt',
    price: 13.45,
    category: 'Pizza',
    image:
      'https://core.chachar.cz/wp-content/uploads/2023/04/23-768x768.jpg',
    ingredients: [
      { name: 'cream sauce', price: 2.99 },
      { name: 'Eidam', price: 1.0 },
      { name: 'spinach', price: 1.25 },
      { name: 'chicken meat', price: 2.0 },
    ],
  },

  {
    id: 31,
    name: 'pub assen',
    price: 13.9,
    category: 'Pizza',
    image: 'https://core.chachar.cz/wp-content/uploads/2023/04/24-768x768.jpg',
    ingredients: [
      { name: 'Tomato sauce', price: 2.99 },
      { name: 'Eidam', price: 1.0 },
      { name: 'camembert', price: 1.5 },
      { name: 'blue cheese', price: 1.0 },
      { name: 'chicken meat', price: 2.0 },
      { name: 'tomato', price: 1.15 },
      { name: 'black olives', price: 0.49 },
    ],
  },

  {
    id: 32,
    name: 'sand mine',
    price: 14.8,
    category: 'Pizza',
    image: 'https://core.chachar.cz/wp-content/uploads/2023/04/25-768x768.jpg',
    ingredients: [
      { name: 'Tomato sauce', price: 2.99 },
      { name: 'Eidam', price: 1.0 },
      { name: 'pork tenderloin', price: 3.0 },
      { name: 'vysocina', price: 0.49 },
      { name: 'sausage', price: 2.0 },
      { name: 'camembert', price: 1.5 },
      { name: 'smoked eidam', price: 1.0 },
      { name: 'corn', price: 0.99 },
      { name: 'chilli', price: 0.5 },
    ],
  },

  {
    id: 33,
    name: 'chachars special',
    price: 14.8,
    caregory: 'Pizza',
    image: 'https://core.chachar.cz/wp-content/uploads/2023/04/26-768x768.jpg',
    ingredients: [
      { name: 'Tomato sauce', price: 2.99 },
      { name: 'Eidam', price: 1.0 },
      { name: 'Ham', price: 1.0 },
      { name: 'Pork Tenderloin', price: 3.0 },
      { name: 'Smoked eidam', price: 1.0 },
      { name: 'camembert', price: 1.5 },
      { name: 'sausage', price: 2.0 },
      { name: 'paprika', price: 1.1 },
      { name: 'chilli', price: 0.5 },
      { name: 'feferons', price: 0.75 },
    ],
  },
  {
    id: 34,
    name: 'mathias',
    price: 13.0,
    category: 'Pizza',
    image: 'https://core.chachar.cz/wp-content/uploads/2023/04/30-768x768.jpg',
    ingredients: [
      { name: 'tomato sauce', price: 2.99 },
      { name: 'eidam', price: 1.0 },
      { name: 'ham', price: 1.0 },
      { name: 'peper salami', price: 1.1 },
      { name: 'smoked eidam', price: 1.0 },
      { name: 'corn', price: 0.99 },
    ],
  },
  {
    id: 35,
    name: 'vidas',
    price: 15.7,
    category: 'Pizza',
    image: 'https://core.chachar.cz/wp-content/uploads/2023/04/31-768x768.jpg',
    ingredients: [
      { name: 'Tomato sauce', price: 2.99 },
      { name: 'smoked cheese', price: 1.0 },
      { name: 'emental', price: 1.0 },
      { name: 'sausage', price: 2.0 },
      { name: 'camembert', price: 1.5 },
      { name: 'paprika', price: 1.1 },
      { name: 'english bacon', price: 1.0 },
      { name: 'chicken meat', price: 2.0 },
      { name: 'pork tenderloin', price: 3.5 },
      { name: 'eidam', price: 1.0 },
    ],
  },

  {
    id: 36,
    name: 'ostrava south',
    price: 12.1,
    category: 'Pizza',
    image: 'https://core.chachar.cz/wp-content/uploads/2023/04/36-768x768.jpg',
    ingredients: [
      { name: 'tomato sauce', price: 2.99 },
      { name: 'eidam', price: 1.0 },
      { name: 'ham', price: 1.0 },
      { name: 'chicken meat', price: 2.0 },
      { name: 'mushrooms', price: 0.75 },
      { name: 'corn', price: 0.25 },
    ],
  },

  {
    id: 37,
    name: 'killer',
    price: 13.9,
    category: 'Pizza',
    image:
      'https://core.chachar.cz/wp-content/uploads/2023/04/43-768x768.jpg',
    ingredients: [
      { name: 'tomato sauce', price: 2.99 },
      { name: 'eidam', price: 1.0 },
      { name: 'english bacon', price: 1.0 },
      { name: 'sausage', price: 2.0 },
      { name: 'Sauerkraut', price: 1.25 },
      { name: 'pulled pork', price: 3.5 },
      { name: 'fried onion', price: 0.55 },
    ],
  },

  {
    id: 38,
    name: 'smoke',
    price: 15.25,
    category: 'Pizza',
    image: 'https://core.chachar.cz/wp-content/uploads/2023/04/49-768x768.jpg',
    ingredients: [
      { name: 'creamy sauce', price: 2.99 },
      { name: 'eidam', price: 1.0 },
      { name: 'english bacon', price: 1.0 },
      { name: 'emental', price: 1.0 },
      { name: 'cambert', price: 1.5 },
      { name: 'blue cheese ', price: 2.0 },
      { name: 'tomato', price: 1.15 },
      { name: 'onion', price: 0.5 },
      { name: 'pork tenderloin', price: 3.0 },
      { name: 'garlic', price: 0.2 },
    ],
  },

  {
    id: 39,
    name: 'exclusive spinach',
    price: 13.9,
    category: 'Pizza',
    image: 'https://core.chachar.cz/wp-content/uploads/2023/04/50-768x768.jpg',
    ingredients: [
      { name: 'cream sauce', price: 2.99 },
      { name: 'chicken meat', price: 2.0 },
      { name: 'spinach', price: 1.25 },
      { name: 'cheese gyran moravia', price: 2.5 },
      { name: 'eidam', price: 1.0 },
    ],
  },
  {
    id: 41,
    name: 'draft radegast bitter from the tank ',
    price: 6.75,
    category: 'Drinks',
    image:
      'https://core.chachar.cz/wp-content/uploads/2021/01/PET_radegast2-768x513.jpg',
    ingredients: [],
  },

  {
    id: 42,
    name: 'kofola 0.25l',
    price: 1.13,
    category: 'Drinks',
    image:
      'https://core.chachar.cz/wp-content/uploads/2023/05/kofola-025-768x768.jpg',
    ingredients: [],
  },

  {
    id: 43,
    name: 'kofola 0.5l',
    price: 1.58,
    category: 'Drinks',
    image:
      'https://core.chachar.cz/wp-content/uploads/2023/05/kofola-05-768x768.jpg',
    ingredients: [],
  },

  {
    id: 44,
    name: 'vinea frizante 1.5',
    price: 1.98,
    category: 'Drinks',
    image:
      'https://core.chachar.cz/wp-content/uploads/2023/05/vinea-frizzante-768x768.jpg',
    ingredients: [],
  },

  {
    id: 115,
    name: 'Targa florio Orange',
    price: 1.50,
    category: 'Drinks',
    image:
      'https://core.chachar.cz/wp-content/uploads/2023/05/targa-pomeranc-plech-768x768.jpg',
    ingredients: [],
  },

  {
    id: 45,
    name: 'radegast ryze horky',
    price: 1.58,
    category: 'Drinks',
    image:
      'https://core.chachar.cz/wp-content/uploads/2023/05/radegast-12-768x768.jpg',
    ingredients: [],
  },

  {
    id: 46,
    name: 'birell redberry',
    price: 1.35,
    category: 'Drinks',
    image:'https://core.chachar.cz/wp-content/uploads/2023/05/birell-limetka-malina-768x768.jpg',
    ingredients: [],
  },

  {
    id: 47,
    name: 'semtex forte 0.5',
    price: 1.8,
    category: 'Drinks',
    image:
      'https://core.chachar.cz/wp-content/uploads/2023/05/semtex-768x768.jpg',
    ingredients: [],
  },
  {
    id: 48,
    name: 'cooked knee',
    price: 9.01,
    category: 'Cooked knee',
    image:
      'https://core.chachar.cz/wp-content/uploads/2023/04/koleno-768x768.jpg',
    ingredients: [],
  },

  {
    id: 49,
    name: 'three wings',
    price: 2.66,
    category: 'Wings',
    image:
      'https://core.chachar.cz/wp-content/uploads/2023/05/wings-3ks-1.jpg',
    ingredients: [
      { name: 'Marinade', price: 1.4 },
      { name: 'green parsley', price: 0.1 },
    ],
  },
  {
    id: 50,
    name: 'Buffalo wings',
    price: 10.31,
    category: 'Wings',
    image:
      'https://core.chachar.cz/wp-content/uploads/2023/05/wings-buffalo.jpg',
    ingredients: [
      { name: 'sweet and spicy sauce', price: 2.99 },
      { name: 'leaf parsley', price: 0.1 },
    ],
  },

  {
    id: 51,
    name: 'Luisiana wings',
    price: 10.31,
    category: 'Wings',
    image:
      'https://core.chachar.cz/wp-content/uploads/2023/05/wings-louisiana.jpg',
    ingredients: [
      { name: 'vinegar and spicy sauce', price: 2.99 },
      { name: 'leaf parsley', price: 0.1 },
    ],
  },
  {
    id: 52,
    name: 'New york wings',
    price: 10.31,
    category: 'Wings',
    image:
      'https://core.chachar.cz/wp-content/uploads/2023/05/wings-new-york.jpg',
    ingredients: [
      { name: 'american bbq sauce', price: 2.99 },
      { name: 'leaf parsley', price: 0.1 },
    ],
  },

  {
    id: 53,
    name: 'combo 1',
    price: 11.21,
    category: 'Wings',
    image:
      'https://core.chachar.cz/wp-content/uploads/2023/05/wings-kombo-1.jpg',
    ingredients: [
      { name: 'marinade', price: 2.99 },
      { name: ' fries', price: 0.5 },
      { name: 'dipping sauce', price: 0.12 },
    ],
  },

  {
    id: 54,
    name: 'combo 2',
    price: 14.81,
    category: 'Wings',
    image:
      'https://core.chachar.cz/wp-content/uploads/2023/05/wings-kombo-2.jpg',
    ingredients: [
      { name: 'marinade', price: 2.99 },
      { name: ' 2 packs fries', price: 1.0 },
      { name: ' 2 dipping sauce', price: 0.24 },
    ],
  },

  {
    id: 55,
    name: 'farmers spaghetti',
    category: 'spaghetti',
    price: 8.51,
    image:
      'https://core.chachar.cz/wp-content/uploads/2023/06/specle-farmarske-768x768.jpg',
    ingredients: [
      { name: 'pork meat', price: 3.0 },
      { name: 'sauerkraut', price: 0.5 },
      { name: 'red onion', price: 0.45 },
      { name: 'fried onion', price: 0.45 },
      { name: 'baked fat', price: 0.15 },
    ],
  },
  {
    id: 56,
    name: 'spaghetti original',
    category: 'spaghetti',
    price: 8.51,
    image:
      'https://core.chachar.cz/wp-content/uploads/2023/06/specle-original-768x768.jpg',
    ingredients: [
      { name: 'chicken meat', price: 3.0 },
      { name: 'mushrooms', price: 0.2 },
      { name: 'spring onion', price: 21 },
      { name: 'cream suace', price: 2.99 },
      { name: 'fried onion', price: 0.45 },
    ],
  },
  {
    id: 57,
    name: 'spaghetti spinach',
    category: 'spaghetti',
    price: 8.51,
    image:
      'https://core.chachar.cz/wp-content/uploads/2023/06/specle-spenatove-768x768.jpg',
    ingredients: [
      { name: 'chicken meat', price: 3.0 },
      { name: 'spinach', price: 0.45 },
      { name: 'cream sauce', price: 2.99 },
      { name: 'cheese gran moravia', price: 1.5 },
    ],
  },
  {
    id: 58,
    name: 'cheesy spaghetti',
    category: 'spaghetti',
    price: 8.51,
    image:
      'https://core.chachar.cz/wp-content/uploads/2023/06/specle-syrove-768x768.jpg',
    ingredients: [
      { name: 'chicken meat', price: 3.0 },
      { name: 'cream sauce', price: 2.99 },
      { name: 'blue cheese', price: 1.5 },
      { name: 'eidam', price: 1.5 },
      { name: 'basil', price: 0.1 },
    ],
  },

  {
    id: 59,
    name: 'hunters spaghetti',
    category: 'spaghetti',
    price: 8.96,
    image:
      'https://core.chachar.cz/wp-content/uploads/2023/06/specle-lovecke-768x768.jpg',
    ingredients: [
      { name: 'chicken meat', price: 3.0 },
      { name: 'mushroom', price: 0.2 },
      { name: 'cream sauce from real mushrooms', price: 3.99 },
      { name: 'herbs from animals', price: 1.0 },
    ],
  },

  {
    id: 60,
    name: 'hunters spaghetti with pork tenderloin',
    category: 'spaghetti',
    price: 8.96,
    image:
      'https://core.chachar.cz/wp-content/uploads/2023/06/specle-lovecke-s-panenkou-768x768.jpg',
    ingredients: [
      { name: 'chicken tenderloin', price: 4.0 },
      { name: 'mushrooms ', price: 0.2 },
      { name: 'cream sauce from real mushrooms', price: 3.99 },
      { name: 'herbs from animals', price: 1.0 },
    ],
  },

  {
    id: 61,
    name: 'czech cheese burger',
    category: 'burgers',
    price: 4.51,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2022/10/cesky_ciz_3-768x576.jpg',
    ingredients: [
      { name: 'cheddar', price: 1.0 },
      { name: 'our special sauce', price: 2.99 },
      { name: 'pickles', price: 0.01 },
      { name: 'lettuce', price: 0.15 },
    ],
  },
  {
    id: 62,
    name: 'queen junior',
    category: 'burgers',
    price: 4.96,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2022/12/queen-junior-1-768x576.jpg',
    ingredients: [
      { name: 'beef meat', price: 3.0 },
      { name: 'caramelized onion', price: 0.2 },
      { name: 'cheddar', price: 1.0 },
      { name: 'english bacon', price: 1.5 },
      { name: 'french sauce', price: 2.99 },
      { name: 'tomato', price: 0.3 },
      { name: 'lettuce', price: 0.5 },
    ],
  },
  {
    id: 63,
    name: 'beat for pork',
    category: 'burgers',
    price: 10.42,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2022/10/Burger-Beat-for-pork-768x576.jpg',
    ingredients: [
      { name: 'pulled pork', price: 3.5 },
      { name: 'tomato', price: 0.3 },
      { name: 'lettuce', price: 0.5 },
      { name: 'garlic sauce', price: 2.99 },
    ],
  },
  {
    id: 64,
    name: 'farmers',
    category: 'burgers',
    price: 4.51,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2022/10/mini-burger-farmÃƒÂ¡Ã…â„¢skÃƒÂ½.jpg',
    ingredients: [
      { name: 'beef meat', price: 3.5 },
      { name: 'garlic sauce frischlii', price: 2.99 },
      { name: 'lettuce', price: 0.5 },
      { name: 'tomato', price: 0.3 },
      { name: 'pickles', price: 0.01 },
    ],
  },
  {
    id: 65,
    name: 'small tortilla',
    category: 'burgers',
    price: 3.14,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2022/10/tortilla_se_stripsy-768x576.jpg',
    ingredients: [
      { name: 'strips', price: 3.0 },
      { name: 'yoghurt sauce', price: 2.99 },
      { name: 'lettuce', price: 0.5 },
      { name: 'tomato', price: 0.3 },
    ],
  },
  {
    id: 66,
    name: 'woodstick',
    category: 'burgers',
    price: 10.88,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2021/08/woodstock-768x513.jpg',
    ingredients: [
      { name: 'beef meat', price: 3.0 },
      { name: 'cooked bacon', price: 1.25 },
      { name: 'golden onion rings', price: 1.5 },
      { name: 'bbq sauce', price: 2.99 },
      { name: 'mustard sauce', price: 2.99 },
      { name: 'french sauce', price: 2.99 },
      { name: 'lettuce', price: 0.5 },
    ],
  },
  {
    id: 67,
    name: 'queen burger',
    category: 'burgers',
    price: 9.97,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2021/08/queen-768x513.jpg',
    ingredients: [
      { name: 'beef meat', price: 4.0 },
      { name: 'caramelized onions', price: 0.2 },
      { name: 'cheddar', price: 1.0 },
      { name: 'english bacon', price: 1.25 },
      { name: 'french sauce', price: 2.99 },
      { name: 'tomato', price: 0.3 },
      { name: 'lettuce', price: 0.5 },
    ],
  },
  {
    id: 68,
    name: 'ozzy',
    category: 'burgers',
    price: 10.88,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2021/08/ozzy-768x513.jpg',
    ingredients: [
      { name: 'beef meat', price: 5.0 },
      { name: 'caramelized onion', price: 0.2 },
      { name: 'crispy bacon', price: 1.25 },
      { name: 'fried egg', price: 1.0 },
      { name: 'pickled pickles', price: 0.01 },
      { name: 'french sauce', price: 2.99 },
      { name: 'belgium sauce', price: 2.99 },
      { name: 'salad mix', price: 0.5 },
    ],
  },
  {
    id: 69,
    name: 'u2',
    category: 'burgers',
    price: 16.34,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2021/09/U2_2-768x513.jpg',
    ingredients: [
      { name: '2 beef meat', price: 6.5 },
      { name: 'beacon', price: 1.25 },
      { name: 'grilled tomato', price: 0.3 },
      { name: 'fried egg', price: 1.0 },
      { name: 'french sauce', price: 2.99 },
      { name: 'dijon sauce', price: 2.99 },
      { name: 'lettuce', price: 0.5 },
    ],
  },

  {
    id: 70,
    name: 'ones noodles',
    category: 'chineese',
    price: 10.42,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2019/04/produkt-1-nudle.png',
    ingredients: [
      { name: 'fried noodles', price: 2.5 },
      { name: 'chicken meat', price: 3.0 },
      { name: 'brocoli', price: 0.3 },
      { name: 'leek', price: 0.1 },
      { name: 'carrot', price: 0.5 },
      { name: 'chineese cabbage', price: 0.45 },
      { name: 'egg', price: 0.75 },
      { name: 'onion', price: 0.35 },
      { name: 'fried onion', price: 0.35 },
    ],
  },
  {
    id: 71,
    name: 'ones rice',
    category: 'chineese',
    price: 10.42,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2019/04/produkt-1-ryze.png',
    ingredients: [
      { name: 'baked rice', price: 2.5 },
      { name: 'chicken meat', price: 3.0 },
      { name: 'brocoli', price: 0.3 },
      { name: 'leek', price: 0.1 },
      { name: 'carrot', price: 0.5 },
      { name: 'chineese cabbage', price: 0.45 },
      { name: 'egg', price: 0.75 },
      { name: 'fried onion', price: 0.35 },
      { name: 'garlic', price: 0.1 },
    ],
  },
  {
    id: 72,
    name: 'twos noodles - not spicy',
    category: 'chineese',
    price: 10.42,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2019/04/produkt-2-nudle.png',
    ingredients: [
      { name: 'fried noodles', price: 2.5 },
      { name: 'pork tenderloin', price: 3.0 },
      { name: 'paprika', price: 0.05 },
      { name: 'leek', price: 0.1 },
      { name: 'onion', price: 0.35 },
      { name: 'garlic', price: 0.1 },
      { name: 'peas', price: 0.01 },
      { name: 'eggs', price: 0.75 },
    ],
  },
  {
    id: 73,
    name: 'twos noodles - spicy',
    category: 'chineese',
    price: 10.42,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2019/04/produkt-2-nudle.png',
    ingredients: [
      { name: 'fried noodles', price: 2.5 },
      { name: 'pork tenderloin', price: 3.0 },
      { name: 'paprika', price: 0.05 },
      { name: 'leek', price: 0.1 },
      { name: 'onion', price: 0.35 },
      { name: 'garlic', price: 0.1 },
      { name: 'peas', price: 0.1 },
      { name: 'eggs', price: 0.75 },
      { name: 'chilli', price: 0.5 },
    ],
  },
  {
    id: 74,
    name: 'twos rice - not spicy',
    category: 'chineese',
    price: 10.42,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2019/04/produkt-2-ryze.png',
    ingredients: [
      { name: 'cooked rice', price: 2.5 },
      { name: 'pork tenderloin', price: 3.0 },
      { name: 'paprika', price: 0.05 },
      { name: 'leek', price: 0.1 },
      { name: 'onion', price: 0.35 },
      { name: 'garlic', price: 0.1 },
      { name: 'peas', price: 0.1 },
      { name: 'eggs', price: 0.75 },
    ],
  },
  {
    id: 75,
    name: 'twos rice - spicy',
    category: 'chineese',
    price: 10.42,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2019/04/produkt-2-ryze.png',
    ingredients: [
      { name: 'cooked rice', price: 2.5 },
      { name: 'pork tenderloin', price: 3.0 },
      { name: 'paprika', price: 0.05 },
      { name: 'leek', price: 0.1 },
      { name: 'onion', price: 0.35 },
      { name: 'garlic', price: 0.1 },
      { name: 'pees', price: 0.1 },
      { name: 'eggs', price: 0.75 },
      { name: 'chilli', price: 0.5 },
    ],
  },
  {
    id: 76,
    name: 'threes - not spicy',
    category: 'chineese',
    price: 10.42,
    image: 'https://chachar.4wdev.cz/wp-content/uploads/2019/04/produkt-3.png',
    ingredients: [
      { name: 'fried noodles', price: 2.5 },
      { name: 'chicken meat', price: 3.0 },
      { name: 'paprika', price: 0.05 },
      { name: 'onion', price: 0.35 },
      { name: 'garlic', price: 0.1 },
      { name: 'leek', price: 0.1 },
      { name: 'carrot', price: 0.5 },
      { name: 'mushrooms', price: 0.15 },
      { name: 'eggs', price: 0.75 },
      { name: 'hoisin sauce', price: 2.99 },
    ],
  },
  {
    id: 77,
    name: 'threes - spicy',
    category: 'chineese',
    price: 10.42,
    image: 'https://chachar.4wdev.cz/wp-content/uploads/2019/04/produkt-3.png',
    ingredients: [
      { name: 'fried noodles', price: 2.5 },
      { name: 'chicken meat', price: 3.0 },
      { name: 'paprika', price: 0.05 },
      { name: 'onion ', price: 0.35 },
      { name: 'garlic', price: 0.1 },
      { name: 'leek', price: 0.1 },
      { name: 'carrot', price: 0.5 },
      { name: 'mushrooms', price: 0.15 },
      { name: 'eggs', price: 0.75 },
      { name: 'chilli', price: 0.5 },
      { name: 'hoisin sauce', price: 2.99 },
    ],
  },
  {
    id: 78,
    name: 'chicken strips not hot',
    category: 'fried classics',
    price: 15.88,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2022/01/stripsy_kyblik-768x512.jpg',
    ingredients: [],
  },

  {
    id: 79,
    name: 'fried chicken strips',
    category: 'fried classics',
    price: 5.42,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2022/01/smazene_stripsy-2-768x512.jpg',
    ingredients: [],
  },

  {
    id: 80,
    name: 'fried cauliflower',
    category: 'fried classics',
    price: 4.05,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2022/01/smazeny_kvetak-1-768x512.jpg',
    ingredients: [],
  },

  {
    id: 81,
    name: 'salad coleslaw',
    category: 'sides',
    price: 2.0,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2022/12/coleslaw-768x576.jpg',
    ingredients: [],
  },

  {
    id: 82,
    name: 'fries 120g',
    category: 'sides',
    price: 2.0,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2022/12/hranolky-768x576.jpg',
    ingredients: [],
  },

  {
    id: 83,
    name: 'mashed potatoes 200g',
    category: 'sides',
    price: 2.23,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2022/01/bramborova_kase-1-768x512.jpg',
    ingredients: [],
  },

  {
    id: 84,
    name: 'onion rings',
    category: 'sides',
    price: 2.91,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2021/04/DSCN0163-768x576.jpg',
    ingredients: [],
  },

  {
    id: 85,
    name: 'potato pancakes with garlic and marjoran',
    category: 'sides',
    price: 2.23,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2019/09/DSC02092-768x513.jpg',
    ingredients: [],
  },

  {
    id: 86,
    name: 'pizza bread',
    category: 'sides',
    price: 2.0,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2019/09/DSC01651-768x513.jpg',
    ingredients: [],
  },

  {
    id: 87,
    name: 'belgium sauce',
    category: 'sides',
    price: 1.37,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2022/12/belgicka-768x576.jpg',
    ingredients: [],
  },

  {
    id: 88,
    name: 'bbq sauce',
    category: 'sides',
    price: 1.37,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2022/12/bbq-768x576.jpg',
    ingredients: [],
  },

  {
    id: 89,
    name: 'sweet chilli sauce',
    category: 'sides',
    price: 1.37,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2022/12/om-sweet-chilli-1-768x576.jpg',
    ingredients: [],
  },

  {
    id: 90,
    name: 'tartar sauce',
    category: 'sides',
    price: 1.37,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2022/12/tatarka-768x576.jpg',
    ingredients: [],
  },

  {
    id: 91,
    name: 'belgium sauce , fries, kofola',
    category: 'sides',
    price: 3.6,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2022/12/combo_belgicka-768x576.jpg',
    ingredients: [],
  },

  {
    id: 92,
    name: 'bbq, fries, kofola',
    category: 'sides',
    price: 3.6,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2022/12/combo_bbq-768x576.jpg',
    ingredients: [],
  },

  {
    id: 93,
    name: 'sweet chilli sauce, fries, kofola',
    category: 'sides',
    price: 3.6,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2022/12/combo_sweet-768x576.jpg',
    ingredients: [],
  },

  {
    id: 94,
    name: 'tartar sauce, fries, kofola',
    category: 'sides',
    price: 3.6,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2022/12/combo_tatarka_cesnek-768x576.jpg',
    ingredients: [],
  },

  {
    id: 95,
    name: 'ketchup sauce, fries, kofola',
    category: 'sides',
    price: 11.79,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2022/12/combo_kecup-768x576.jpg',
    ingredients: [],
  },

  {
    id: 96,
    name: 'peanut butter cup 465ml',
    category: 'ice cream',
    price: 11.79,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2019/09/DSC01987-768x513.jpg',
    ingredients: [],
  },

  {
    id: 97,
    name: 'cookie dough 465ml',
    category: 'ice cream',
    price: 11.79,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2019/09/DSC01956-768x513.jpg',
    ingredients: [],
  },

  {
    id: 98,
    name: 'karamel sutra core 465ml',
    category: 'ice cream',
    price: 11.79,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2019/09/DSC01945-768x513.jpg',
    ingredients: [],
  },

  {
    id: 99,
    name: 'netflix 465ml',
    category: 'ice cream',
    price: 11.79,
    image:
      'https://chachar.4wdev.cz/wp-content/uploads/2020/11/DSCN0120-768x576.jpg',
    ingredients: [],
  },
];
const OrderApp = () => {
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('Pizza');
   const [deliveryAddress, setDeliveryAddress] = useState('');

  const addToCart = (item) => {
    const newCart = [...cart];
    const index = newCart.findIndex((cartItem) => cartItem.id === item.id);
    if (index !== -1) {
      newCart[index].quantity++;
    } else {
      newCart.push({ ...item, quantity: 1, selectedIngredients: [] });
    }
    setCart(newCart);
  };

  const decrementCartItem = (itemId) => {
    const newCart = [...cart];
    const index = newCart.findIndex((cartItem) => cartItem.id === itemId);
    if (index !== -1) {
      newCart[index].quantity--;
      if (newCart[index].quantity === 0) {
        newCart.splice(index, 1); 
      }
    }
    setCart(newCart);
  };

  const addIngredientToCartItem = (itemId, ingredientName) => {
    const newCart = [...cart];
    const index = newCart.findIndex((cartItem) => cartItem.id === itemId);
    if (index !== -1) {
      const selectedIngredient = newCart[index].ingredients.find(
        (ingredient) => ingredient.name === ingredientName
      );
      if (selectedIngredient) {
        newCart[index].selectedIngredients.push(selectedIngredient);
      }
    }
    setCart(newCart);
  };
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  const filteredMenu =
    selectedCategory === 'All'
      ? menuData
      : menuData.filter((item) => item.category === selectedCategory);

  const removeIngredientFromCartItem = (itemId, ingredientName) => {
    const newCart = [...cart];
    const index = newCart.findIndex((cartItem) => cartItem.id === itemId);
    if (index !== -1) {
      const ingredientIndex = newCart[index].selectedIngredients.findIndex(
        (ingredient) => ingredient.name === ingredientName
      );
      if (ingredientIndex !== -1) {
        newCart[index].selectedIngredients.splice(ingredientIndex, 1);
      }
    }
    setCart(newCart);
  };

  const removeItem = (id) => {
    const newCart = cart.filter((cartItem) => cartItem.id !== id);
    setCart(newCart);
  };

  const updateIngredients = (itemId, ingredient) => {
    const newCart = [...cart];
    const index = newCart.findIndex((cartItem) => cartItem.id === itemId);
    if (index !== -1) {
      const updatedItem = { ...newCart[index] };
      const ingredientIndex = updatedItem.ingredients.findIndex(
        (ing) => ing === ingredient
      );
      if (ingredientIndex !== -1) {
        updatedItem.ingredients.splice(ingredientIndex, 1);
      } else {
        updatedItem.ingredients.push(ingredient);
      }
      newCart[index] = updatedItem;
      setCart(newCart);
    }
  };

  const getTotal = () => {
    return cart
      .reduce((total, item) => {
        const itemPrice =
          item.price +
          item.selectedIngredients.reduce((ingredientTotal, ingredient) => {
            const selectedIngredient = item.ingredients.find(
              (ing) => ing.name === ingredient
            );
            return (
              ingredientTotal +
              (selectedIngredient ? selectedIngredient.price : 0)
            );
          }, 0);
        return total + item.quantity * itemPrice;
      }, 0)
      .toFixed(2);
  };

  const checkout = () => {
    const totalAmount = getTotal();
    Alert.alert('Checkout', `Total Amount: $${totalAmount}\nDelivery Address: ${deliveryAddress}`, [
      { text: 'OK', onPress: () => {
          resetCart();
          navigation.navigate('Details');
        }
      },
    ]);
  };

  
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.productItem}
      onPress={() => addToCart(item)}>
      <Image source={{ uri: item.image }} style={styles.productImage} />
      <Text style={styles.productName}>{item.name}</Text>
      <Text style={styles.productPrice}>${item.price}</Text>
    </TouchableOpacity>
  );

  const renderCartItem = ({ item }) => {
    return (
      <View style={styles.cartItemContainer}>
        <Image
          source={{ uri: item.image }}
          style={styles.cartItemImage}
          resizeMode="cover"
          onError={() => console.log('Failed to load image')}
        />
        <View style={styles.cartItemDetails}>
          <Text style={styles.cartItemName}>{item.name}</Text>
          <Text style={styles.cartItemPrice}>
            ${item.price.toFixed(2)} x {item.quantity} = $
            {(item.price * item.quantity).toFixed(2)}
          </Text>
          <Text style={styles.cartItemIngredients}>
            Selected Ingredients:
            {item.selectedIngredients
              .map((ingredient) => ingredient.name)
              .join(', ')}
          </Text>
          <View style={styles.cartItemIngredientsButtons}>
            {item.ingredients.map((ingredient) => (
              <Button
                key={ingredient.name}
                title={
                  item.selectedIngredients.find(
                    (selectedIngredient) =>
                      selectedIngredient.name === ingredient.name
                  )
                    ? `Remove ${ingredient.name}`
                    : `Add ${ingredient.name}`
                }
                onPress={() => {
                  if (
                    item.selectedIngredients.find(
                      (selectedIngredient) =>
                        selectedIngredient.name === ingredient.name
                    )
                  ) {
                    removeIngredientFromCartItem(item.id, ingredient.name);
                  } else {
                    addIngredientToCartItem(item.id, ingredient.name);
                  }
                }}
              />
            ))}
          </View>
          <Button title="Remove" onPress={() => removeItem(item.id)} />
          {item.quantity > 1 && (
            <Button
              title="Remove One"
              onPress={() => decrementCartItem(item.id)}
            />
          )}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.container}>
        <Text style={styles.heading}>Menu</Text>
        <Picker
          selectedValue={selectedCategory}
          style={styles.categoryPicker}
          onValueChange={handleCategoryChange}>
          <Picker.Item label="Pizza" value="Pizza" />
          <Picker.Item label="Drinks" value="Drinks" />
          <Picker.Item label="Cooked knee" value="Cooked knee" />
          <Picker.Item label="Wings" value="Wings" />
          <Picker.Item label="spaghetti" value="spaghetti" />
          <Picker.Item label="burgers" value="burgers" />
          <Picker.Item label="chineese" vlaue="chinesse" />
          <Picker.Item label="fried classics" value="fried classics" />
          <Picker.Item label="sides" value="sides" />
          <Picker.Item label="ice cream" value="ice cream" />
        </Picker>
        <FlatList
          data={filteredMenu}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          numColumns={2}
        />
      </View>
      <Text style={styles.heading}>Cart</Text>
      <FlatList
        data={cart}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderCartItem}
      />
    

     <View style={styles.deliveryDetailsContainer}>
        <Text style={styles.deliveryDetailsLabel}>Delivery Address:</Text>
        <TextInput
          style={styles.deliveryDetailsInput}
          placeholder="Enter delivery address"
          value={deliveryAddress}
          onChangeText={setDeliveryAddress}
        />
      </View>


   <View style={styles.checkoutContainer}>
        <Text style={styles.totalText}>Total: ${getTotal()}</Text>
        <TouchableOpacity style={styles.checkoutButton} onPress={checkout}>
          <Text style={styles.checkoutButtonText}>Checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fffffff',
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#050505',
  },
  productItem: {
    flex: 1,
    margin: 8,
    padding: 16,
    backgroundColor: '#05050505',
    borderRadius: 8,
    alignItems: 'center',
  },
  productImage: {
    width: 115,
    height: 115,
    marginBottom: 8,
    borderRadius: 8,
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 14,
    color: '#888',
  },
  cartItemContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  cartItemImage: {
    width: 100,
    height: 100,
    borderRadius: 8,
    marginRight: 16,
  },
  cartItemDetails: {
    flex: 1,
  },
  cartItemName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  cartItemPrice: {
    fontSize: 14,
    color: '#888',
    marginBottom: 4,
  },
  cartItemIngredients: {
    fontSize: 14,
    marginBottom: 4,
  },
  cartItemIngredientsButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  checkoutContainer: {
    marginTop: 10,
    alignItems: 'center',
    padding: 8, // Adjusted padding to make the entire checkout smaller
  },
  totalText: {
    fontSize: 16, // Reduced fontSize for the total text
    fontWeight: 'bold',
    marginBottom: 5,
  },
  checkoutButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 6, // Adjusted paddingVertical to make the button smaller
    paddingHorizontal: 12, // Adjusted paddingHorizontal to make the button smaller
    borderRadius: 5,
    marginBottom: 5, // Added marginBottom to separate the button from the total text
  },
  checkoutButtonText: {
    color: '#ffffff',
    fontSize: 14, // Reduced fontSize for the button text
    fontWeight: 'bold',
  },
});

export default OrderApp;
