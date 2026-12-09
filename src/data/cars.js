// KOVAI CARS - 14 models, 3 listings per model

const modelImages = {
  "BMW 3 Series": {
    exterior: [
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/BMW/3-Series/10574/1761732994122/front-left-side-47.jpg",
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/BMW/3-Series/10574/1761732994122/side-view-(left)-90.jpg",
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/BMW/3-Series/10574/1761732994122/rear-left-view-121.jpg"
    ],
    interior: [
      "https://stimg.cardekho.com/images/carinteriorimages/930x620/BMW/3-Series/10574/1761734020865/dashboard-59.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/930x620/BMW/3-Series/10574/1761734020865/steering-wheel-54.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/BMW/3-Series/10574/1761734020865/dashboard-59.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/BMW/3-Series/10574/1761734020865/steering-wheel-54.jpg"
    ]
  },
  "Mercedes-Benz C-Class": {
    exterior: [
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/Mercedes-Benz/C-Class/10858/1774342626058/front-right-view-120.jpg",
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/Mercedes-Benz/C-Class/10858/1774342626058/side-view-(left)-90.jpg",
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/Mercedes-Benz/C-Class/10858/1774342626058/rear-left-view-121.jpg"
    ],
    interior: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Mercedes-Benz_C_220d_4MATIC_All-Terrain_%28X206%29_interior.jpg/1280px-Mercedes-Benz_C_220d_4MATIC_All-Terrain_%28X206%29_interior.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/2017_Mercedes-Benz_C-Class_S205_Interior.jpg/1280px-2017_Mercedes-Benz_C-Class_S205_Interior.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Mercedes-Benz_C-Class_W205_JPN_003.JPG/1280px-Mercedes-Benz_C-Class_W205_JPN_003.JPG",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/M%C3%BCnster%2C_Beresa%2C_Mercedes-Benz_C-Klasse_Cabrio_--_2018_--_1738.jpg/1280px-M%C3%BCnster%2C_Beresa%2C_Mercedes-Benz_C-Klasse_Cabrio_--_2018_--_1738.jpg"
    ]
  },
  "Audi A6": {
    exterior: [
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/Audi/A6/10552/1700631019657/front-view-118.jpg",
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/Audi/A6/10552/1700631019657/side-view-(left)-90.jpg",
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/Audi/A6/10552/1700631019657/rear-left-view-121.jpg"
    ],
    interior: [
      "https://stimg.cardekho.com/images/carinteriorimages/930x620/Audi/A6/10552/1700630964086/dashboard-59.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/930x620/Audi/A6/10552/1700630964086/steering-wheel-54.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Audi/A6/10552/1700630964086/dashboard-59.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Audi/A6/10552/1700630964086/steering-wheel-54.jpg"
    ]
  },
  "Hyundai Creta": {
    exterior: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/2022_Hyundai_Creta_%28SU2%29_1.5AT_grey_front_view_in_Brunei.jpg/1280px-2022_Hyundai_Creta_%28SU2%29_1.5AT_grey_front_view_in_Brunei.jpg",
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/Hyundai/Creta/8667/1751535724464/window-line-158.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/2022_Hyundai_Creta_%28SU2%29_1.5AT_grey_rear_view_in_Brunei.jpg/1280px-2022_Hyundai_Creta_%28SU2%29_1.5AT_grey_rear_view_in_Brunei.jpg"
    ],
    interior: [
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Hyundai/Creta/8667/1751535903895/dashboard-59.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Hyundai/Creta/8667/1751535903895/steering-wheel-54.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Hyundai/Creta/8667/1751535903895/door-view-of-driver-seat-51.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Hyundai/Creta/8667/1751535903895/rear-seats-52.jpg"
    ]
  },
  "Toyota Fortuner": {
    exterior: [
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/Toyota/Fortuner/10904/1755075007369/front-view-118.jpg",
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/Toyota/Fortuner/10904/1755075007369/side-view-(left)-90.jpg",
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/Toyota/Fortuner/10904/1755075007369/rear-left-view-121.jpg"
    ],
    interior: [
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Toyota/Fortuner/10904/1755075351708/dashboard-59.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Toyota/Fortuner/10904/1755075351708/steering-wheel-54.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Toyota/Fortuner/10904/1755075351708/door-view-of-driver-seat-51.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Toyota/Fortuner/10906/1781091179287/rear-seats-52.jpg"
    ]
  },
  "Honda City": {
    exterior: [
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/Honda/City/13532/1780294607751/front-right-view-120.jpg",
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/Honda/City/13532/1780294607751/exterior-image-166.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/2022_Honda_City_ZX_i-VTEC_%28India%29_rear_view.jpg/1280px-2022_Honda_City_ZX_i-VTEC_%28India%29_rear_view.jpg"
    ],
    interior: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/2020_Honda_City_V_interior_%28Malaysia%29.png/1280px-2020_Honda_City_V_interior_%28Malaysia%29.png",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Honda/City/13532/1780294530038/steering-wheel-54.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Honda/City/13532/1780294530038/door-view-of-driver-seat-51.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Honda/City/13532/1781672551037/rear-seats-52.jpg"
    ]
  },
  "Tata Nexon": {
    exterior: [
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/Tata/Nexon/9675/1756363999554/front-right-view-120.jpg",
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/Tata/Nexon/9675/1756364066883/window-line-158.jpg",
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/Tata/Nexon/9675/1778825266265/rear-left-view-121.jpg"
    ],
    interior: [
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Tata/Nexon/9675/1756364274759/dashboard-59.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Tata/Nexon/9675/1756364274759/steering-wheel-54.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Tata/Nexon/9675/1756364274759/door-view-of-driver-seat-51.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Tata/Nexon/9675/1778825248554/rear-seats-52.jpg"
    ]
  },
  "Kia Seltos": {
    exterior: [
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/Kia/Seltos/13094/1778328978290/front-left-side-47.jpg",
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/Kia/Seltos/13094/1778328978290/side-view-(left)-90.jpg",
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/Kia/Seltos/13094/1778328978290/rear-right-side-48.jpg"
    ],
    interior: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/2020_Kia_Seltos_SX_-_Interior_2.jpg/1280px-2020_Kia_Seltos_SX_-_Interior_2.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Kia/Seltos/13094/1778328722973/steering-wheel-54.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Kia/Seltos/13094/1778328722973/door-view-of-driver-seat-51.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Kia/Seltos/13092/1778825244435/rear-seats-52.jpg"
    ]
  },
  "Tata Harrier": {
    exterior: [
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/Tata/Harrier/12811/1766125902990/front-right-view-120.jpg",
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/Tata/Harrier/12811/1766125902990/side-view-(left)-90.jpg",
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/Tata/Harrier/12811/1766125902990/rear-view-119.jpg"
    ],
    interior: [
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Tata/Harrier/9368/1766126153463/dashboard-59.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Tata/Harrier/9368/1766126153463/steering-wheel-54.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Tata/Harrier/9368/1766126153463/door-view-of-driver-seat-51.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Tata/Harrier/9368/1766126066355/rear-seats-52.jpg"
    ]
  },
  "Mahindra XUV700": {
    exterior: [
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/Mahindra/XUV700/10794/1762509966753/front-left-side-47.jpg",
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/Mahindra/XUV700/10794/1762509966753/side-view-(left)-90.jpg",
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/Mahindra/XUV700/10794/1762509966753/rear-left-view-121.jpg"
    ],
    interior: [
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Mahindra/XUV700/10794/1762510135403/dashboard-59.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Mahindra/XUV700/10794/1762510135403/steering-wheel-54.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Mahindra/XUV700/10794/1762510135403/door-view-of-driver-seat-51.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Mahindra/XUV700/10794/1762510135403/rear-seats-52.jpg"
    ]
  },
  "MG Hector": {
    exterior: [
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/MG/Hector/13125/1783321472876/front-left-side-47.jpg",
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/MG/Hector/13125/1765801652897/exterior-image-164.jpg",
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/MG/Hector/13125/1765801652897/taillight-44.jpg"
    ],
    interior: [
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/MG/Hector/13125/1765801744105/dashboard-59.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/MG/Hector/13125/1765801744105/steering-wheel-54.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/MG/Hector/13125/1765801744105/door-view-of-driver-seat-51.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/MG_Hector_Plus_%28India%29_interior_view.png/1280px-MG_Hector_Plus_%28India%29_interior_view.png"
    ]
  },
  "Volkswagen Virtus": {
    exterior: [
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/Volkswagen/Virtus/10619/1722405056835/front-view-118.jpg",
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/Volkswagen/Virtus/10619/1722405056835/exterior-image-167.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/2023_Volkswagen_Virtus_Topline_rear_20230520.jpg/1280px-2023_Volkswagen_Virtus_Topline_rear_20230520.jpg"
    ],
    interior: [
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Volkswagen/Virtus/10619/1722404949982/dashboard-59.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Volkswagen/Virtus/10619/1722404949982/steering-wheel-54.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Volkswagen/Virtus/10618/1749647442008/door-view-of-driver-seat-51.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Volkswagen/Virtus/10619/1722404949982/rear-seats-52.jpg"
    ]
  },
  "Skoda Slavia": {
    exterior: [
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/Skoda/Slavia/13310/1791271542189/front-left-side-47.jpg",
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/Skoda/Slavia/13310/1791271542189/side-view-(left)-90.jpg",
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/Skoda/Slavia/13310/1791271542189/rear-left-view-121.jpg"
    ],
    interior: [
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Skoda/Slavia/13310/1791271610156/dashboard-59.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Skoda/Slavia/13310/1791271610156/steering-wheel-54.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Skoda/Slavia/13310/1791271610156/door-view-of-driver-seat-51.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Skoda/Slavia/13310/1791271610156/rear-seats-52.jpg"
    ]
  },
  "Mahindra Thar": {
    exterior: [
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/Mahindra/Thar/13948/1790588115946/front-left-side-47.jpg",
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/Mahindra/Thar/13948/1790588115946/side-view-(left)-90.jpg",
      "https://stimg.cardekho.com/images/carexteriorimages/630x420/Mahindra/Thar/13948/1790588115946/rear-left-view-121.jpg"
    ],
    interior: [
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Mahindra/Thar/13948/1790588210163/dashboard-59.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Mahindra/Thar/13948/1790588210163/steering-wheel-54.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Mahindra/Thar/13948/1790588210163/door-view-of-driver-seat-51.jpg",
      "https://stimg.cardekho.com/images/carinteriorimages/630x420/Mahindra/Thar/13948/1790588210163/rear-seats-52.jpg"
    ]
  }
};

const baseCars = [
  { id: 1, name: "BMW 3 Series", brand: "BMW", model: "320d Sport", year: 2022, price: 4200000, fuel: "Diesel", transmission: "Automatic", bodyType: "Sedan", km: 24000, color: "Black", engine: "1995 cc", engineType: "TwinPower Turbo Diesel", cylinders: 4, power: "190 bhp", torque: "400 Nm", seats: 5, owner: "1st Owner", tag: "Premium Choice", condition: "Excellent", insurance: "Valid", description: "The BMW 3 Series combines dynamic performance, premium comfort and advanced technology." },
  { id: 2, name: "Mercedes-Benz C-Class", brand: "Mercedes-Benz", model: "C 220d", year: 2023, price: 4850000, fuel: "Diesel", transmission: "Automatic", bodyType: "Sedan", km: 18000, color: "Silver", engine: "1950 cc", engineType: "Turbo Diesel", cylinders: 4, power: "194 bhp", torque: "400 Nm", seats: 5, owner: "1st Owner", tag: "Luxury", condition: "Excellent", insurance: "Valid", description: "Experience refined luxury with the Mercedes-Benz C-Class, featuring elegant styling and premium comfort." },
  { id: 3, name: "Audi A6", brand: "Audi", model: "Premium Plus", year: 2023, price: 5500000, fuel: "Petrol", transmission: "Automatic", bodyType: "Sedan", km: 15000, color: "Grey", engine: "1984 cc", engineType: "TFSI Petrol", cylinders: 4, power: "241 bhp", torque: "370 Nm", seats: 5, owner: "1st Owner", tag: "Luxury Sedan", condition: "Excellent", insurance: "Valid", description: "The Audi A6 delivers sophisticated design, advanced technology and a comfortable driving experience." },
  { id: 4, name: "Hyundai Creta", brand: "Hyundai", model: "SX", year: 2022, price: 1250000, fuel: "Petrol", transmission: "Manual", bodyType: "SUV", km: 28000, color: "White", engine: "1497 cc", engineType: "Naturally Aspirated Petrol", cylinders: 4, power: "113 bhp", torque: "144 Nm", seats: 5, owner: "1st Owner", tag: "Popular SUV", condition: "Good", insurance: "Valid", description: "The Hyundai Creta offers practical comfort, modern features and everyday SUV versatility." },
  { id: 5, name: "Toyota Fortuner", brand: "Toyota", model: "2.8 4x2 AT", year: 2021, price: 3150000, fuel: "Diesel", transmission: "Automatic", bodyType: "SUV", km: 35000, color: "Black", engine: "2755 cc", engineType: "Turbo Diesel", cylinders: 4, power: "201 bhp", torque: "500 Nm", seats: 7, owner: "1st Owner", tag: "Premium SUV", condition: "Good", insurance: "Valid", description: "The Toyota Fortuner is known for its commanding road presence, spacious cabin and strong performance." },
  { id: 6, name: "Honda City", brand: "Honda", model: "ZX CVT", year: 2022, price: 1450000, fuel: "Petrol", transmission: "Automatic", bodyType: "Sedan", km: 22000, color: "White", engine: "1498 cc", engineType: "i-VTEC Petrol", cylinders: 4, power: "119 bhp", torque: "145 Nm", seats: 5, owner: "1st Owner", tag: "Comfort", condition: "Excellent", insurance: "Valid", description: "The Honda City offers refined comfort, spacious interiors and smooth performance." },
  { id: 7, name: "Tata Nexon", brand: "Tata", model: "XZ Plus", year: 2023, price: 1050000, fuel: "Petrol", transmission: "Manual", bodyType: "SUV", km: 12000, color: "Blue", engine: "1199 cc", engineType: "Turbo Petrol", cylinders: 3, power: "118 bhp", torque: "170 Nm", seats: 5, owner: "1st Owner", tag: "Value Choice", condition: "Excellent", insurance: "Valid", description: "The Tata Nexon combines modern styling, practicality and everyday driving comfort." },
  { id: 8, name: "Kia Seltos", brand: "Kia", model: "HTK Plus", year: 2022, price: 1350000, fuel: "Diesel", transmission: "Manual", bodyType: "SUV", km: 26000, color: "Grey", engine: "1493 cc", engineType: "CRDi Diesel", cylinders: 4, power: "114 bhp", torque: "250 Nm", seats: 5, owner: "1st Owner", tag: "Popular Choice", condition: "Good", insurance: "Valid", description: "The Kia Seltos features contemporary styling, practical space and modern technology." },
  { id: 9, name: "Tata Harrier", brand: "Tata", model: "XZA Plus", year: 2023, price: 1850000, fuel: "Diesel", transmission: "Automatic", bodyType: "SUV", km: 16000, color: "Black", engine: "1956 cc", engineType: "Kryotec Turbo Diesel", cylinders: 4, power: "168 bhp", torque: "350 Nm", seats: 5, owner: "1st Owner", tag: "Premium SUV", condition: "Excellent", insurance: "Valid", description: "The Tata Harrier offers bold styling, a spacious cabin and strong highway performance." },
  { id: 10, name: "Mahindra XUV700", brand: "Mahindra", model: "AX7", year: 2023, price: 2150000, fuel: "Petrol", transmission: "Automatic", bodyType: "SUV", km: 14000, color: "White", engine: "1997 cc", engineType: "mStallion Turbo Petrol", cylinders: 4, power: "197 bhp", torque: "380 Nm", seats: 7, owner: "1st Owner", tag: "Family SUV", condition: "Excellent", insurance: "Valid", description: "The Mahindra XUV700 delivers powerful performance, advanced features and family-friendly space." },
  { id: 11, name: "MG Hector", brand: "MG", model: "Sharp Pro", year: 2023, price: 1750000, fuel: "Petrol", transmission: "Automatic", bodyType: "SUV", km: 19000, color: "Red", engine: "1451 cc", engineType: "Turbo Petrol", cylinders: 4, power: "141 bhp", torque: "250 Nm", seats: 5, owner: "1st Owner", tag: "Smart SUV", condition: "Excellent", insurance: "Valid", description: "The MG Hector offers a spacious cabin, connected technology and premium comfort." },
  { id: 12, name: "Volkswagen Virtus", brand: "Volkswagen", model: "GT Plus", year: 2023, price: 1650000, fuel: "Petrol", transmission: "Automatic", bodyType: "Sedan", km: 11000, color: "Blue", engine: "1498 cc", engineType: "TSI Turbo Petrol", cylinders: 4, power: "148 bhp", torque: "250 Nm", seats: 5, owner: "1st Owner", tag: "Sporty Sedan", condition: "Excellent", insurance: "Valid", description: "The Volkswagen Virtus delivers a sporty driving experience with elegant European styling." },
  { id: 13, name: "Skoda Slavia", brand: "Skoda", model: "Style", year: 2023, price: 1580000, fuel: "Petrol", transmission: "Automatic", bodyType: "Sedan", km: 13000, color: "White", engine: "1498 cc", engineType: "TSI Turbo Petrol", cylinders: 4, power: "148 bhp", torque: "250 Nm", seats: 5, owner: "1st Owner", tag: "Premium Sedan", condition: "Excellent", insurance: "Valid", description: "The Skoda Slavia combines elegant design, spacious interiors and engaging performance." },
  { id: 14, name: "Mahindra Thar", brand: "Mahindra", model: "LX Hard Top", year: 2022, price: 1550000, fuel: "Diesel", transmission: "Manual", bodyType: "SUV", km: 21000, color: "Red", engine: "2184 cc", engineType: "mHawk Turbo Diesel", cylinders: 4, power: "130 bhp", torque: "300 Nm", seats: 4, owner: "1st Owner", tag: "Adventure SUV", condition: "Good", insurance: "Valid", description: "The Mahindra Thar is designed for adventure with rugged styling and capable performance." }
];

const cars = baseCars.flatMap((car, index) => {
  const images = modelImages[car.name];
  const variations = [
    { year: car.year, price: car.price, km: car.km, color: car.color, owner: "1st Owner", tag: car.tag },
    { year: car.year, price: Math.round(car.price * 0.96), km: car.km + 7000, color: "Silver", owner: "2nd Owner", tag: "Value Choice" },
    { year: Math.max(car.year - 1, 2018), price: Math.round(car.price * 0.92), km: car.km + 14000, color: "White", owner: "1st Owner", tag: "Special Listing" }
  ];

  return variations.map((variation, variantIndex) => ({
    ...car,
    id: index * 3 + variantIndex + 1,
    year: variation.year,
    price: variation.price,
    km: variation.km,
    color: variation.color,
    owner: variation.owner,
    tag: variation.tag,
    listingNumber: variantIndex + 1,
    image: images.exterior[0],
    gallery: [...images.exterior],
    exteriorGallery: [...images.exterior],
    interiorImages: [...images.interior],
    interior: [...images.interior],
    description: `${car.description} Demo listing ${variantIndex + 1}.`
  }));
});

export default cars;
