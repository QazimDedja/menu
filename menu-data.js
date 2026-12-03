window.menuData = {
  offers: {
    label: "Offers",
    categories: [
      {
        id: "offers",
        title: "Offers / Ofertat",
        items: [
          { name: "Afternoon Briosh", price: 90 }
        ]
      }
    ]
  },
  food: {
    label: "Food",
    categories: [
      {
        id: "breakfast-brunch",
        title: "Breakfast & Brunch",
        items: [
          { name: "Tosk Klasik", price: 150 },
          { name: "Tost Avokado", price: 400 },
          { name: "Veze sy", price: 400 },
          { name: "Omlete", price: 400 },
          { name: "Extra Omlete", price: 500 },
          { name: "Briosh", price: 150 },
          { name: "Pancakes me fruta dhe nutella", price: 500 },
          { name: "Pancakes me fruta dhe mjalte", price: 450 },
          { name: "Petulla me mjalte", price: 350 },
          { name: "Petulla me Nutella", price: 350 },
          { name: "Petulla + Pancakes me nutella dhe fruta", price: 750 }
        ]
      },
      {
        id: "soups",
        title: "Supe / Soups",
        items: [
          { name: "Supe Karrote & Xhinxher", price: 250 },
          { name: "Supe Brokoli", price: 300 },
          { name: "Supe Pule", price: 300 }
        ]
      },
      {
        id: "salads",
        title: "Sallata / Salads",
        items: [
          {
            name: "Cezar",
            price: 550,
            description: "Iceberg, salcë Caesar, pomodorini, krutona, Parmigiano, fileto pule, pancetë, misër."
          },
          {
            name: "Art Thur",
            price: 500,
            description: "Pomodorini, qepë e kuqe, avokado, djathë i bardhë."
          },
          {
            name: "Greke",
            price: 400,
            description: "Domate, kastravec, qepë, spec, djathë, sallatë jeshile, ullinj."
          }
        ]
      },
      {
        id: "pasta",
        title: "Pasta",
        items: [
          {
            name: "Penne Bolognese",
            price: 550,
            description: "Salse domate me mish të grirë viçi."
          },
          {
            name: "Penne alla Vodka",
            price: 500,
            description: "Salse domate, pesto borziloku, hudher, vodka, pancetë."
          },
          {
            name: "Spaghetti Art Thur",
            price: 450,
            description: "Pesto borziloku, salcicë, panna, pomodorini."
          },
          {
            name: "Spaghetti al Pomodoro",
            price: 450,
            description: "Salse pomodorini."
          },
          {
            name: "Penne Arrabiata",
            price: 400,
            description: "Salse domate, spec djegës, hudher."
          }
        ]
      },
      {
        id: "burgers-sandwiches",
        title: "Burgers & Sandwiches",
        items: [
          { name: "Smash Burger", price: 450 },
          { name: "Crispy Chicken Burger", price: 500, comingSoon: true },
          { name: "Burger", price: 550, comingSoon: true },
          { name: "Sweet Chilli Chicken Sandwich", price: 350, comingSoon: true }
        ]
      },
      {
        id: "sweet-crepes",
        title: "Krepa te embel / Sweet Crepes",
        items: [
          { name: "Nutella", price: 200 },
          {
            name: "Delizia",
            price: 230,
            description: "Nutella dhe biskota."
          },
          {
            name: "Lidia",
            price: 280,
            description: "Nutella, banane dhe biskota."
          },
          {
            name: "Oreo",
            price: 280,
            description: "Oreo, cokollate e bardhe dhe biskote."
          },
          {
            name: "Malibu",
            price: 250,
            description: "Cokollate e bardhe, arre kokos dhe rum Malibu."
          }
        ]
      },
      {
        id: "savory-crepes",
        title: "Krepa te kripur / Savory Crepes",
        items: [
          {
            name: "Lunch",
            price: 300,
            description: "Krem djathi, guda, proshute pule dhe domate."
          },
          {
            name: "Berlin",
            price: 300,
            description: "Krem djathi, guda, salcice pule dhe ullinj."
          },
          {
            name: "Spicy",
            price: 350,
            description: "Krem djathi, guda, spinata piccante, spec dhe Tabasco."
          },
          {
            name: "Alla Crema",
            price: 300,
            description: "Krem djathi, proshute pule, guda dhe kerpudhe."
          }
        ]
      },
      {
        id: "finger-food",
        title: "Finger Food",
        items: [
          { name: "Small French Fries", price: 150 },
          { name: "French Fries", price: 200 },
          { name: "Chicken Tenders", comingSoon: true },
          { name: "Chicken Wings", comingSoon: true },
          { name: "Suxhuk Bites", comingSoon: true },
          { name: "Panko Shrimps", comingSoon: true }
        ]
      }
    ]
  },
  drinks: {
    label: "Drinks",
    categories: [
      {
        id: "coffee-hot-drinks",
        title: "Kafeteria / Coffee & Hot Drinks",
        items: [
          { name: "Kafe", price: 70 },
          { name: "Kafe Turke", price: 70 },
          { name: "Americano", price: 120 },
          { name: "Makiato", price: 80 },
          { name: "Freddo", price: 150 },
          { name: "Frappe", price: 250 },
          { name: "Dekafeinato", price: 100 },
          { name: "Cappuccino", price: 180 },
          { name: "Cappuccino me kafe", price: 150 },
          { name: "Cappuccino e Ftohte", price: 250 },
          { name: "Kakao", price: 180 },
          { name: "Kakao e ftohte", price: 250 },
          { name: "Cokollate e nxehte", price: 180 },
          { name: "Cokollate e ftohte", price: 250 },
          { name: "Salep", price: 180 },
          { name: "Qumesht gote", price: 100 },
          { name: "Caj Bustine", price: 80 },
          { name: "Caj Bio", price: 200 }
        ]
      },
      {
        id: "cold-drinks",
        title: "Freskuese / Cold Drinks",
        items: [
          { name: "Uje Natyral", price: 80 },
          { name: "Uje me Gaz", price: 80 },
          { name: "Uje me Vitamina", price: 150 },
          { name: "Coca Cola", price: 180 },
          { name: "Fanta", price: 180 },
          { name: "Soda", price: 180 },
          { name: "B52", price: 200 },
          { name: "Bravo", price: 200 },
          { name: "Ice Tea", price: 180 },
          { name: "Tonic Water", price: 180 },
          { name: "Bitter", price: 150 },
          { name: "Crodino", price: 150 },
          { name: "Red Bull", price: 350 },
          { name: "Orange Juice", price: 300 },
          { name: "Mix Juice", price: 350 },
          { name: "Rose Lemonade", price: 450 }
        ]
      },
      {
        id: "beer-wine",
        title: "Vere & Birra · Wine & Beer",
        items: [
          { name: "Vere me Gote (Giacondi)", price: 200 },
          { name: "Vere me Gote (Nespolino)", price: 350 },
          { name: "Vere Shishe Nespolino", price: 1850 },
          { name: "Heineken", price: 350 },
          { name: "Peroni", price: 200 },
          { name: "Leffe", price: 450 },
          { name: "Stella Artois", price: 300 },
          { name: "Paulaner", price: 450 },
          { name: "Birre pa Alcohol", price: 300 },
          { name: "Budweiser 0.33l", price: 200 }
        ]
      },
      {
        id: "cocktails",
        title: "Cocktails",
        items: [
          { name: "Aperol Spritz", price: 500 },
          { name: "Bombay Tonic", price: 600 },
          { name: "Gordons Tonic", price: 400 },
          { name: "Vodka Tonic", price: 600 },
          { name: "Vodka Lemon", price: 600 }
        ]
      },
      {
        id: "spirits",
        title: "Alkolike / Spirits",
        items: [
          { name: "Gin Bombay", price: 450 },
          { name: "Gin Gordons", price: 300 },
          { name: "Baileys", price: 350 },
          { name: "Vodka", price: 350 },
          { name: "Disaronno", price: 400 },
          { name: "Sambuca", price: 350 },
          { name: "Chivas", price: 450 },
          { name: "Amaro Del Capo", price: 350 },
          { name: "Amaro Montenegro", price: 350 },
          { name: "Vecchia Romana", price: 350 },
          { name: "Jack", price: 400 },
          { name: "Jagger", price: 350 },
          { name: "Metaxa", price: 350 },
          { name: "RedLabel", price: 400 },
          { name: "Branka", price: 350 },
          { name: "Konjak", price: 100 },
          { name: "Raki", price: 100 },
          { name: "Tequila", price: 250 },
          { name: "J&B", price: 350 }
        ]
      }
    ]
  }
};
