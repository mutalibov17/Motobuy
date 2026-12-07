/* ==========================================================================
   MOTO LEGEND — PREMIUM MOTORCYCLE SHOP
   Yaratuvchi: NUMONOV MIRODIL
   ========================================================================== */

// ==================== 1. LOADING & NAVBAR ====================
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loader').classList.add('fade-out');
    }, 800);
});

window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('open');
});

// ==================== 2. UNIQUE IMAGE POOLS BY STYLE ====================
// Har bir mototsikl o'ziga xos rasm olishi uchun turli rakurs va modellardagi yuqori sifatli rasmlar bazasi
const imgSuperbike = [
    "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1615172282427-9a57ef2d142e?auto=format&fit=crop&w=900&q=80",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJBgVdffpBEA43baOpCf1G9wUMzX8sklyRdMSdZL4wkA&s=10",
    "https://images.unsplash.com/photo-1635073908681-b4dfbd6015e8?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1547549082-6bc09f2049ae?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1611241443322-b5524914fe20?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1622185135505-2d795003994a?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1580310614729-ccd69652491d?auto=format&fit=crop&w=900&q=80"
];

const imgNakedStreet = [
    "https://images.unsplash.com/photo-1558980664-2506fca6bfc2?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1558981359-219d6364c9c8?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=900&q=80",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYXlYdyl_cc0clF6pufmR9L8hSni7Je9jAoDd2ZtqyZg&s=10",
    "https://images.unsplash.com/photo-1508357941501-0924cf312bbd?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1515777315835-281b94c9589f?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1571646750134-a12202b2a47d?auto=format&fit=crop&w=900&q=80"
];

const imgCruiserRetro = [
    "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1558980394-4c7c9299fe96?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1558981033-0f0309284409?auto=format&fit=crop&w=900&q=80",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4-yQ5toqHYPTZz0Pcd8bawr3d_VNC84oXDFmw03FluA&s=10",
    "https://images.unsplash.com/photo-1558980663-3685c1d673c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1558981408-db0ecd8a1ee4?auto=format&fit=crop&w=900&q=80",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYXlYdyl_cc0clF6pufmR9L8hSni7Je9jAoDd2ZtqyZg&s=10"
];

const imgAdventureTouring = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYXlYdyl_cc0clF6pufmR9L8hSni7Je9jAoDd2ZtqyZg&s=10",
    "https://images.unsplash.com/photo-1588627541420-fce3f661b779?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1519750292352-c9fc17322ed7?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1595078475328-1ab05d0a6a0e?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1616423640778-28d1b53229bd?auto=format&fit=crop&w=900&q=80",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDf_PgGFiytgjFbJvCEO6b3HT69E5sAH2surCwpiEMxA&s=10"
];

// ==================== 3. 54 TA REAL TEXNIK MA'LUMOTLI MOTOTSIKLLAR ====================
const motorcycles = [
    // BMW Motorrad (5)
    { id: 1, brand: "BMW Motorrad", name: "BMW M 1000 RR", year: 2026, cc: 999, power: "212 ot kuchi", weight: "192 kg", topSpeed: 314, fuel: "6.5 L/100km", price: 38500, oldPrice: 41000, category: "Superbike", tags: ["premium", "bestseller", "discount"], img: imgSuperbike[0] },
    { id: 2, brand: "BMW Motorrad", name: "BMW S 1000 RR", year: 2025, cc: 999, power: "210 ot kuchi", weight: "197 kg", topSpeed: 303, fuel: "6.4 L/100km", price: 24900, oldPrice: null, category: "Sport", tags: ["bestseller"], img: imgSuperbike[1] },
    { id: 3, brand: "BMW Motorrad", name: "BMW R 1300 GS Adventure", year: 2026, cc: 1300, power: "145 ot kuchi", weight: "237 kg", topSpeed: 225, fuel: "4.8 L/100km", price: 26800, oldPrice: null, category: "Adventure", tags: ["new", "bestseller"], img: imgAdventureTouring[0] },
    { id: 4, brand: "BMW Motorrad", name: "BMW R 18 Transcontinental", year: 2024, cc: 1802, power: "91 ot kuchi", weight: "427 kg", topSpeed: 180, fuel: "5.8 L/100km", price: 29500, oldPrice: 32000, category: "Touring", tags: ["premium", "discount"], img: imgCruiserRetro[0] },
    { id: 5, brand: "BMW Motorrad", name: "BMW R nineT Scrambler", year: 2024, cc: 1170, power: "109 ot kuchi", weight: "223 kg", topSpeed: 200, fuel: "5.1 L/100km", price: 16400, oldPrice: null, category: "Retro Motorcycle", tags: [], img: imgCruiserRetro[1] },

    // Ducati (5)
    { id: 6, brand: "Ducati", name: "Ducati Panigale V4 R", year: 2026, cc: 998, power: "240.5 ot kuchi", weight: "172 kg", topSpeed: 325, fuel: "7.2 L/100km", price: 46500, oldPrice: null, category: "Superbike", tags: ["premium", "new"], img: imgSuperbike[2] },
    { id: 7, brand: "Ducati", name: "Ducati Streetfighter V4 SP2", year: 2025, cc: 1103, power: "208 ot kuchi", weight: "196 kg", topSpeed: 299, fuel: "7.0 L/100km", price: 37900, oldPrice: 39500, category: "Naked Bike", tags: ["premium", "discount"], img: imgNakedStreet[0] },
    { id: 8, brand: "Ducati", name: "Ducati Diavel V4", year: 2025, cc: 1158, power: "168 ot kuchi", weight: "223 kg", topSpeed: 270, fuel: "6.4 L/100km", price: 28900, oldPrice: null, category: "Cruiser", tags: ["bestseller"], img: imgCruiserRetro[2] },
    { id: 9, brand: "Ducati", name: "Ducati Multistrada V4 Pikes Peak", year: 2026, cc: 1158, power: "170 ot kuchi", weight: "214 kg", topSpeed: 265, fuel: "6.5 L/100km", price: 32400, oldPrice: null, category: "Adventure", tags: ["new"], img: imgAdventureTouring[1] },
    { id: 10, brand: "Ducati", name: "Ducati Monster SP", year: 2024, cc: 937, power: "111 ot kuchi", weight: "186 kg", topSpeed: 235, fuel: "5.2 L/100km", price: 15800, oldPrice: null, category: "Street Bike", tags: [], img: imgNakedStreet[1] },

    // Kawasaki (5)
    { id: 11, brand: "Kawasaki", name: "Kawasaki Ninja H2R", year: 2026, cc: 998, power: "310 ot kuchi", weight: "216 kg", topSpeed: 380, fuel: "8.5 L/100km", price: 58000, oldPrice: null, category: "Premium Collection", tags: ["premium", "bestseller"], img: imgSuperbike[3] },
    { id: 12, brand: "Kawasaki", name: "Kawasaki Ninja ZX-10RR", year: 2025, cc: 998, power: "204 ot kuchi", weight: "207 kg", topSpeed: 299, fuel: "6.3 L/100km", price: 29800, oldPrice: 31500, category: "Superbike", tags: ["discount"], img: imgSuperbike[4] },
    { id: 13, brand: "Kawasaki", name: "Kawasaki Z H2 SE", year: 2025, cc: 998, power: "200 ot kuchi", weight: "240 kg", topSpeed: 285, fuel: "6.8 L/100km", price: 21500, oldPrice: null, category: "Naked Bike", tags: [], img: imgNakedStreet[2] },
    { id: 14, brand: "Kawasaki", name: "Kawasaki Ninja 650 KRT", year: 2024, cc: 649, power: "68 ot kuchi", weight: "193 kg", topSpeed: 212, fuel: "4.5 L/100km", price: 9400, oldPrice: null, category: "Sport", tags: ["bestseller"], img: imgSuperbike[5] },
    { id: 15, brand: "Kawasaki", name: "Kawasaki Z900RS Cafe", year: 2024, cc: 948, power: "111 ot kuchi", weight: "215 kg", topSpeed: 230, fuel: "5.3 L/100km", price: 13200, oldPrice: null, category: "Retro Motorcycle", tags: [], img: imgCruiserRetro[3] },

    // Yamaha (5)
    { id: 16, brand: "Yamaha", name: "Yamaha YZF-R1M", year: 2026, cc: 998, power: "200 ot kuchi", weight: "202 kg", topSpeed: 299, fuel: "6.8 L/100km", price: 28500, oldPrice: null, category: "Superbike", tags: ["premium", "new"], img: imgSuperbike[6] },
    { id: 17, brand: "Yamaha", name: "Yamaha MT-10 SP", year: 2025, cc: 998, power: "166 ot kuchi", weight: "214 kg", topSpeed: 260, fuel: "6.6 L/100km", price: 18200, oldPrice: 19500, category: "Naked Bike", tags: ["discount"], img: imgNakedStreet[3] },
    { id: 18, brand: "Yamaha", name: "Yamaha YZF-R7", year: 2025, cc: 689, power: "73.4 ot kuchi", weight: "188 kg", topSpeed: 222, fuel: "4.2 L/100km", price: 10200, oldPrice: null, category: "Sport", tags: ["bestseller"], img: imgSuperbike[7] },
    { id: 19, brand: "Yamaha", name: "Yamaha Ténéré 700 World Raid", year: 2024, cc: 689, power: "73.4 ot kuchi", weight: "220 kg", topSpeed: 195, fuel: "4.3 L/100km", price: 13800, oldPrice: null, category: "Adventure", tags: [], img: imgAdventureTouring[2] },
    { id: 20, brand: "Yamaha", name: "Yamaha XSR900 GP", year: 2026, cc: 890, power: "119 ot kuchi", weight: "200 kg", topSpeed: 240, fuel: "5.0 L/100km", price: 14900, oldPrice: null, category: "Retro Motorcycle", tags: ["new"], img: imgCruiserRetro[4] },

    // Honda (5)
    { id: 21, brand: "Honda", name: "Honda CBR1000RR-R Fireblade SP", year: 2026, cc: 999, power: "218 ot kuchi", weight: "201 kg", topSpeed: 305, fuel: "6.5 L/100km", price: 29900, oldPrice: null, category: "Superbike", tags: ["premium", "new"], img: imgSuperbike[8] },
    { id: 22, brand: "Honda", name: "Honda Gold Wing Tour DCT", year: 2025, cc: 1833, power: "126 ot kuchi", weight: "385 kg", topSpeed: 200, fuel: "5.5 L/100km", price: 33500, oldPrice: 35000, category: "Touring", tags: ["premium", "discount"], img: imgAdventureTouring[3] },
    { id: 23, brand: "Honda", name: "Honda CB1000 Hornet SP", year: 2025, cc: 999, power: "155 ot kuchi", weight: "211 kg", topSpeed: 255, fuel: "5.9 L/100km", price: 13900, oldPrice: null, category: "Street Bike", tags: [], img: imgNakedStreet[4] },
    { id: 24, brand: "Honda", name: "Honda CRF1100L Africa Twin", year: 2024, cc: 1084, power: "102 ot kuchi", weight: "231 kg", topSpeed: 205, fuel: "4.9 L/100km", price: 16900, oldPrice: null, category: "Adventure", tags: [], img: imgAdventureTouring[4] },
    { id: 25, brand: "Honda", name: "Honda Rebel 1100 DCT", year: 2024, cc: 1084, power: "87 ot kuchi", weight: "233 kg", topSpeed: 185, fuel: "5.1 L/100km", price: 12400, oldPrice: null, category: "Cruiser", tags: [], img: imgCruiserRetro[5] },

    // Suzuki (4)
    { id: 26, brand: "Suzuki", name: "Suzuki Hayabusa (3rd Gen)", year: 2026, cc: 1340, power: "190 ot kuchi", weight: "264 kg", topSpeed: 299, fuel: "6.7 L/100km", price: 21800, oldPrice: null, category: "Sport", tags: ["bestseller", "new"], img: imgSuperbike[9] },
    { id: 27, brand: "Suzuki", name: "Suzuki GSX-R1000R", year: 2024, cc: 999, power: "202 ot kuchi", weight: "203 kg", topSpeed: 299, fuel: "6.4 L/100km", price: 19400, oldPrice: 20800, category: "Superbike", tags: ["discount"], img: imgSuperbike[0] },
    { id: 28, brand: "Suzuki", name: "Suzuki GSX-S1000GT+", year: 2025, cc: 999, power: "152 ot kuchi", weight: "226 kg", topSpeed: 250, fuel: "6.1 L/100km", price: 15200, oldPrice: null, category: "Touring", tags: [], img: imgAdventureTouring[5] },
    { id: 29, brand: "Suzuki", name: "Suzuki Katana", year: 2024, cc: 999, power: "152 ot kuchi", weight: "215 kg", topSpeed: 245, fuel: "6.0 L/100km", price: 14100, oldPrice: null, category: "Street Bike", tags: [], img: imgNakedStreet[5] },

    // KTM (4)
    { id: 30, brand: "KTM", name: "KTM 1390 Super Duke R Evo", year: 2026, cc: 1350, power: "190 ot kuchi", weight: "200 kg", topSpeed: 280, fuel: "6.6 L/100km", price: 23500, oldPrice: null, category: "Naked Bike", tags: ["new", "bestseller"], img: imgNakedStreet[6] },
    { id: 31, brand: "KTM", name: "KTM RC 8C (Track Edition)", year: 2025, cc: 889, power: "135 ot kuchi", weight: "142 kg", topSpeed: 285, fuel: "6.2 L/100km", price: 41000, oldPrice: null, category: "Premium Collection", tags: ["premium"], img: imgSuperbike[1] },
    { id: 32, brand: "KTM", name: "KTM 1290 Super Adventure S", year: 2024, cc: 1301, power: "160 ot kuchi", weight: "227 kg", topSpeed: 250, fuel: "5.7 L/100km", price: 21200, oldPrice: 22900, category: "Adventure", tags: ["discount"], img: imgAdventureTouring[0] },
    { id: 33, brand: "KTM", name: "KTM 390 Duke", year: 2025, cc: 398, power: "45 ot kuchi", weight: "165 kg", topSpeed: 170, fuel: "3.4 L/100km", price: 6800, oldPrice: null, category: "Street Bike", tags: [], img: imgNakedStreet[7] },

    // Harley-Davidson (5)
    { id: 34, brand: "Harley-Davidson", name: "Harley-Davidson CVO Road Glide", year: 2026, cc: 1977, power: "115 ot kuchi", weight: "380 kg", topSpeed: 190, fuel: "6.0 L/100km", price: 44900, oldPrice: null, category: "Premium Collection", tags: ["premium", "new"], img: imgCruiserRetro[6] },
    { id: 35, brand: "Harley-Davidson", name: "Harley-Davidson Fat Boy 114", year: 2025, cc: 1868, power: "94 ot kuchi", weight: "317 kg", topSpeed: 180, fuel: "5.6 L/100km", price: 23800, oldPrice: null, category: "Cruiser", tags: ["bestseller"], img: imgCruiserRetro[7] },
    { id: 36, brand: "Harley-Davidson", name: "Harley-Davidson Sportster S", year: 2024, cc: 1252, power: "121 ot kuchi", weight: "228 kg", topSpeed: 220, fuel: "5.1 L/100km", price: 17900, oldPrice: 19200, category: "Cruiser", tags: ["discount"], img: imgCruiserRetro[0] },
    { id: 37, brand: "Harley-Davidson", name: "Harley-Davidson LiveWire S2 Del Mar", year: 2025, cc: 0, power: "84 ot kuchi (Elektr)", weight: "198 kg", topSpeed: 166, fuel: "0 L (180 km zaxira)", price: 16500, oldPrice: null, category: "Electric Motorcycle", tags: ["new"], img: imgNakedStreet[0] },
    { id: 38, brand: "Harley-Davidson", name: "Harley-Davidson Pan America 1250", year: 2024, cc: 1252, power: "150 ot kuchi", weight: "258 kg", topSpeed: 220, fuel: "5.5 L/100km", price: 20500, oldPrice: null, category: "Adventure", tags: [], img: imgAdventureTouring[1] },

    // Triumph (4)
    { id: 39, brand: "Triumph", name: "Triumph Rocket 3 Storm R", year: 2026, cc: 2458, power: "182 ot kuchi", weight: "317 kg", topSpeed: 240, fuel: "6.8 L/100km", price: 26900, oldPrice: null, category: "Cruiser", tags: ["premium", "new"], img: imgCruiserRetro[1] },
    { id: 40, brand: "Triumph", name: "Triumph Speed Triple 1200 RR", year: 2025, cc: 1160, power: "180 ot kuchi", weight: "199 kg", topSpeed: 275, fuel: "6.3 L/100km", price: 21900, oldPrice: 23400, category: "Sport", tags: ["discount"], img: imgSuperbike[2] },
    { id: 41, brand: "Triumph", name: "Triumph Bonneville T120 Black", year: 2024, cc: 1200, power: "80 ot kuchi", weight: "236 kg", topSpeed: 185, fuel: "4.7 L/100km", price: 14200, oldPrice: null, category: "Retro Motorcycle", tags: [], img: imgCruiserRetro[2] },
    { id: 42, brand: "Triumph", name: "Triumph Tiger 1200 GT Explorer", year: 2025, cc: 1160, power: "150 ot kuchi", weight: "255 kg", topSpeed: 220, fuel: "5.2 L/100km", price: 23200, oldPrice: null, category: "Touring", tags: [], img: imgAdventureTouring[2] },

    // Aprilia (4)
    { id: 43, brand: "Aprilia", name: "Aprilia RSV4 Factory 1100", year: 2026, cc: 1099, power: "217 ot kuchi", weight: "202 kg", topSpeed: 305, fuel: "6.9 L/100km", price: 27800, oldPrice: null, category: "Superbike", tags: ["premium", "new"], img: imgSuperbike[3] },
    { id: 44, brand: "Aprilia", name: "Aprilia Tuono V4 Factory", year: 2025, cc: 1077, power: "175 ot kuchi", weight: "209 kg", topSpeed: 270, fuel: "6.7 L/100km", price: 20400, oldPrice: null, category: "Naked Bike", tags: [], img: imgNakedStreet[1] },
    { id: 45, brand: "Aprilia", name: "Aprilia RS 660 Extrema", year: 2025, cc: 659, power: "100 ot kuchi", weight: "180 kg", topSpeed: 240, fuel: "4.9 L/100km", price: 13600, oldPrice: 14500, category: "Sport", tags: ["discount"], img: imgSuperbike[4] },
    { id: 46, brand: "Aprilia", name: "Aprilia Tuareg 660", year: 2024, cc: 659, power: "80 ot kuchi", weight: "204 kg", topSpeed: 195, fuel: "4.0 L/100km", price: 12800, oldPrice: null, category: "Adventure", tags: [], img: imgAdventureTouring[3] },

    // MV Agusta (4)
    { id: 47, brand: "MV Agusta", name: "MV Agusta Superveloce 1000 Serie Oro", year: 2026, cc: 998, power: "208 ot kuchi", weight: "194 kg", topSpeed: 300, fuel: "6.8 L/100km", price: 68000, oldPrice: null, category: "Premium Collection", tags: ["premium", "new"], img: imgSuperbike[5] },
    { id: 48, brand: "MV Agusta", name: "MV Agusta Brutale 1000 RR", year: 2025, cc: 998, power: "208 ot kuchi", weight: "186 kg", topSpeed: 300, fuel: "6.9 L/100km", price: 39500, oldPrice: null, category: "Naked Bike", tags: ["premium"], img: imgNakedStreet[2] },
    { id: 49, brand: "MV Agusta", name: "MV Agusta F3 RR", year: 2025, cc: 798, power: "155 ot kuchi", weight: "173 kg", topSpeed: 265, fuel: "6.1 L/100km", price: 26900, oldPrice: 28500, category: "Sport", tags: ["discount"], img: imgSuperbike[6] },
    { id: 50, brand: "MV Agusta", name: "MV Agusta Dragster RR SCS", year: 2024, cc: 798, power: "140 ot kuchi", weight: "175 kg", topSpeed: 245, fuel: "5.9 L/100km", price: 24200, oldPrice: null, category: "Street Bike", tags: [], img: imgNakedStreet[3] },

    // Royal Enfield & Electric (4)
    { id: 51, brand: "Royal Enfield", name: "Royal Enfield Continental GT 650", year: 2025, cc: 648, power: "47 ot kuchi", weight: "211 kg", topSpeed: 169, fuel: "3.9 L/100km", price: 7900, oldPrice: null, category: "Retro Motorcycle", tags: ["bestseller"], img: imgCruiserRetro[3] },
    { id: 52, brand: "Royal Enfield", name: "Royal Enfield Super Meteor 650", year: 2025, cc: 648, power: "47 ot kuchi", weight: "241 kg", topSpeed: 160, fuel: "4.1 L/100km", price: 8500, oldPrice: null, category: "Cruiser", tags: [], img: imgCruiserRetro[4] },
    { id: 53, brand: "Royal Enfield", name: "Royal Enfield Himalayan 450", year: 2024, cc: 452, power: "40 ot kuchi", weight: "196 kg", topSpeed: 155, fuel: "3.5 L/100km", price: 6600, oldPrice: 7100, category: "Adventure", tags: ["discount"], img: imgAdventureTouring[4] },
    { id: 54, brand: "BMW Motorrad", name: "BMW CE 04 Futuristic Electric", year: 2026, cc: 0, power: "42 ot kuchi (Elektr)", weight: "231 kg", topSpeed: 130, fuel: "0 L (130 km zaxira)", price: 14500, oldPrice: null, category: "Electric Motorcycle", tags: ["new"], img: imgNakedStreet[4] }
];

// ==================== 4. 10 TA MAXSUS KATEGORIYALAR ====================
const specialCategories = [
    { name: "Sport", title: "Sport mototsikllar", desc: "Tezlik va aerodinamika", img: imgSuperbike[1] },
    { name: "Superbike", title: "Superbike", desc: "200+ ot kuchiga ega gigantlar", img: imgSuperbike[2] },
    { name: "Naked Bike", title: "Naked Bike", desc: "Shahar ko'chalari hukmdori", img: imgNakedStreet[0] },
    { name: "Cruiser", title: "Cruiser", desc: "Erkinlik va klassik qudrat", img: imgCruiserRetro[2] },
    { name: "Touring", title: "Touring", desc: "Uzoq masofali qulay sayohat", img: imgAdventureTouring[3] },
    { name: "Adventure", title: "Adventure", desc: "Har qanday yo'lsizlikka tayyor", img: imgAdventureTouring[0] },
    { name: "Street Bike", title: "Street Bike", desc: "Chaqqon va zamonaviy", img: imgNakedStreet[4] },
    { name: "Electric Motorcycle", title: "Electric Motorcycle", desc: "Kelajak texnologiyasi", img: imgNakedStreet[0] },
    { name: "Retro Motorcycle", title: "Retro Motorcycle", desc: "Afsonaviy klassik uslub", img: imgCruiserRetro[3] },
    { name: "Premium Collection", title: "Premium Collection", desc: "Cheklangan eksklyuziv seriya", img: imgSuperbike[3] }
];

// ==================== 5. AKSESSUARLAR DO'KONI ====================
const accessoriesData = [
    { id: 101, cat: "Moto shlemlar", name: "AGV Pista GP RR Carbon Shlem", price: 1450, img: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=600&q=80" },
    { id: 102, cat: "Moto qo‘lqoplar", name: "Alpinestars Supertech Racing Qo‘lqop", price: 320, img: "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=600&q=80" },
    { id: 103, cat: "Moto kurtkalar", name: "Dainese Racing 4 Charm Kurtka", price: 690, img: "https://images.unsplash.com/photo-1558980394-4c7c9299fe96?auto=format&fit=crop&w=600&q=80" },
    { id: 104, cat: "Moto etiklar", name: "Sidi Rex Air Sport Moto Etik", price: 480, img: "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&w=600&q=80" },
    { id: 105, cat: "Himoya vositalari", name: "Alpinestars Tech-Air 5 Airbag Himoya", price: 780, img: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=600&q=80" },
    { id: 106, cat: "Ko‘zoynaklar", name: "100% Armega Mirror Moto Ko‘zoynak", price: 115, img: "https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?auto=format&fit=crop&w=600&q=80" },
    { id: 107, cat: "Moto sumkalar", name: "Kriega R25 Waterproof Moto Ryukzak", price: 240, img: "https://images.unsplash.com/photo-1625043484555-df68450f3a41?auto=format&fit=crop&w=600&q=80" },
    { id: 108, cat: "Telefon ushlagichlari", name: "Quad Lock Pro Vibration Damper", price: 95, img: "https://images.unsplash.com/photo-1558980664-2506fca6bfc2?auto=format&fit=crop&w=600&q=80" },
    { id: 109, cat: "Moto ehtiyot qismlari", name: "Akrapovič Titanium Exhaust Tizimi", price: 2200, img: "https://images.unsplash.com/photo-1615172282427-9a57ef2d142e?auto=format&fit=crop&w=600&q=80" }
];

// ==================== 6. STATE & LOCALSTORAGE ====================
let cart = JSON.parse(localStorage.getItem('motoLegendCart')) || [];
let compareList = JSON.parse(localStorage.getItem('motoLegendCompare')) || [];
let currentUser = JSON.parse(localStorage.getItem('motoLegendUser')) || null;

let filteredMotos = [...motorcycles];
let currentPage = 1;
const itemsPerPage = 9;

// ==================== 7. INITIALIZE UI ====================
document.addEventListener('DOMContentLoaded', () => {
    renderBrands();
    renderCategories();
    populateFilterOptions();
    applyFilters();
    switchShowcase('premium', document.querySelector('.tab-btn'));
    renderAccessories('all');
    updateCartUI();
    updateCompareUI();
    updateAuthUI();
    setupFAQ();
});

function renderBrands() {
    const brands = [...new Set(motorcycles.map(m => m.brand))];
    const grid = document.getElementById('brandsGrid');
    grid.innerHTML = brands.map(b => `
        <div class="brand-pill" onclick="quickFilterBrand('${b}')">${b}</div>
    `).join('');
}

function renderCategories() {
    const grid = document.getElementById('categoriesGrid');
    grid.innerHTML = specialCategories.map(c => {
        const count = motorcycles.filter(m => m.category === c.name).length;
        return `
            <div class="category-card" onclick="quickFilterCategory('${c.name}')">
                <img src="${c.img}" alt="${c.title}">
                <div class="category-overlay">
                    <h3>${c.title}</h3>
                    <span>${c.desc} (${count} ta)</span>
                </div>
            </div>
        `;
    }).join('');
}

function populateFilterOptions() {
    const brands = [...new Set(motorcycles.map(m => m.brand))];
    const brandSelect = document.getElementById('brandFilter');
    brands.forEach(b => {
        brandSelect.innerHTML += `<option value="${b}">${b}</option>`;
    });

    const catSelect = document.getElementById('categoryFilter');
    specialCategories.forEach(c => {
        catSelect.innerHTML += `<option value="${c.name}">${c.title}</option>`;
    });

    const tdSelect = document.getElementById('tdMoto');
    motorcycles.forEach(m => {
        tdSelect.innerHTML += `<option value="${m.name}">${m.name} ($${m.price.toLocaleString()})</option>`;
    });
}

// ==================== 8. FILTERING & SORTING ====================
['searchInput', 'brandFilter', 'categoryFilter', 'engineFilter', 'yearFilter', 'priceFilter', 'sortFilter'].forEach(id => {
    document.getElementById(id).addEventListener('input', () => {
        currentPage = 1;
        applyFilters();
    });
});

function quickFilterBrand(brand) {
    document.getElementById('brandFilter').value = brand;
    currentPage = 1;
    applyFilters();
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
}

function quickFilterCategory(cat) {
    document.getElementById('categoryFilter').value = cat;
    currentPage = 1;
    applyFilters();
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
}

function resetFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('brandFilter').value = 'all';
    document.getElementById('categoryFilter').value = 'all';
    document.getElementById('engineFilter').value = 'all';
    document.getElementById('yearFilter').value = 'all';
    document.getElementById('priceFilter').value = 'all';
    document.getElementById('sortFilter').value = 'popular';
    currentPage = 1;
    applyFilters();
}

function applyFilters() {
    const search = document.getElementById('searchInput').value.toLowerCase();
    const brand = document.getElementById('brandFilter').value;
    const cat = document.getElementById('categoryFilter').value;
    const engine = document.getElementById('engineFilter').value;
    const year = document.getElementById('yearFilter').value;
    const price = document.getElementById('priceFilter').value;
    const sort = document.getElementById('sortFilter').value;

    filteredMotos = motorcycles.filter(m => {
        const matchSearch = m.name.toLowerCase().includes(search) || m.brand.toLowerCase().includes(search);
        const matchBrand = brand === 'all' || m.brand === brand;
        const matchCat = cat === 'all' || m.category === cat;
        const matchYear = year === 'all' || m.year.toString() === year;

        let matchEngine = true;
        if (engine !== 'all') {
            const [minE, maxE] = engine.split('-').map(Number);
            matchEngine = m.cc >= minE && m.cc <= maxE;
        }

        let matchPrice = true;
        if (price !== 'all') {
            const [minP, maxP] = price.split('-').map(Number);
            matchPrice = m.price >= minP && m.price <= maxP;
        }

        return matchSearch && matchBrand && matchCat && matchYear && matchEngine && matchPrice;
    });

    if (sort === 'price-asc') filteredMotos.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') filteredMotos.sort((a, b) => b.price - a.price);
    if (sort === 'newest') filteredMotos.sort((a, b) => b.year - a.year);

    document.getElementById('resultCount').textContent = filteredMotos.length;
    renderCatalog();
}

function renderCatalog() {
    const grid = document.getElementById('motoGrid');
    const start = (currentPage - 1) * itemsPerPage;
    const paginated = filteredMotos.slice(start, start + itemsPerPage);

    if (paginated.length === 0) {
        grid.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 40px;"><h3>Hech qanday mototsikl topilmadi</h3><p>Filtrlarni o'zgartirib qayta urinib ko'ring.</p></div>`;
        document.getElementById('pagination').innerHTML = '';
        return;
    }

    grid.innerHTML = paginated.map(m => createMotoCard(m)).join('');
    renderPagination();
}

function createMotoCard(m) {
    const isCompared = compareList.includes(m.id);
    return `
        <div class="moto-card">
            <div class="moto-img-wrap">
                <img src="${m.img}" alt="${m.name}" loading="lazy">
                <div class="moto-badges">
                    <span class="m-badge">${m.year}</span>
                    <span class="m-badge">${m.category}</span>
                    ${m.oldPrice ? `<span class="m-badge discount">AKSIYA</span>` : ''}
                </div>
                <button class="compare-check ${isCompared ? 'active' : ''}" onclick="toggleCompare(${m.id})" title="Solishtirishga qo'shish">
                    <i class="fa-solid fa-scale-balanced"></i>
                </button>
            </div>
            <div class="moto-body">
                <div class="moto-brand">${m.brand}</div>
                <h3 class="moto-title">${m.name}</h3>
                <div class="moto-specs">
                    <div class="spec-box"><span>Dvigatel</span><strong>${m.cc === 0 ? 'Elektr' : m.cc + ' cc'}</strong></div>
                    <div class="spec-box"><span>Max tezlik</span><strong>${m.topSpeed} km/h</strong></div>
                    <div class="spec-box"><span>Quvvat</span><strong>${m.power.split(' ')[0]} HP</strong></div>
                </div>
                <div class="moto-price-row">
                    <div>
                        <span class="moto-price">$${m.price.toLocaleString()}</span>
                        ${m.oldPrice ? `<span class="old-price">$${m.oldPrice.toLocaleString()}</span>` : ''}
                    </div>
                </div>
                <div class="moto-actions">
                    <button class="btn-card btn-detail" onclick="openDetailModal(${m.id})">
                        <i class="fa-solid fa-eye"></i> Batafsil
                    </button>
                    <button class="btn-card btn-buy" onclick="quickBuy(${m.id})">
                        Buyurtma
                    </button>
                    <button class="btn-card btn-cart-icon" onclick="addToCart(${m.id}, 'moto')" title="Savatchaga qo'shish">
                        <i class="fa-solid fa-cart-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

function renderPagination() {
    const totalPages = Math.ceil(filteredMotos.length / itemsPerPage);
    const pag = document.getElementById('pagination');
    let html = '';
    for (let i = 1; i <= totalPages; i++) {
        html += `<button class="page-btn ${i === currentPage ? 'active' : ''}" onclick="goToPage(${i})">${i}</button>`;
    }
    pag.innerHTML = html;
}

function goToPage(page) {
    currentPage = page;
    renderCatalog();
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
}

// ==================== 9. SHOWCASE & ACCESSORIES ====================
function switchShowcase(tag, btn) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    const list = motorcycles.filter(m => m.tags.includes(tag)).slice(0, 6);
    document.getElementById('showcaseGrid').innerHTML = list.map(m => createMotoCard(m)).join('');
}

function renderAccessories(cat) {
    const grid = document.getElementById('accGrid');
    const items = cat === 'all' ? accessoriesData : accessoriesData.filter(a => a.cat === cat);
    grid.innerHTML = items.map(a => `
        <div class="acc-card">
            <img src="${a.img}" alt="${a.name}">
            <div class="acc-body">
                <span class="acc-cat">${a.cat}</span>
                <h4>${a.name}</h4>
                <div class="acc-bottom">
                    <span class="acc-price">$${a.price}</span>
                    <button class="btn-card btn-buy" onclick="addToCart(${a.id}, 'acc')">
                        <i class="fa-solid fa-cart-plus"></i> Savatchaga
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function filterAccessories(cat, btn) {
    document.querySelectorAll('.acc-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderAccessories(cat);
}

// ==================== 10. DETAIL & 360° VIEW MODAL ====================
function openDetailModal(id) {
    const m = motorcycles.find(item => item.id === id);
    if (!m) return;

    // 360 rakurslar galereyasi uchun 3 xil ko'rinish
    const views = [
        { label: "Old / Yon 360°", url: m.img, filter: "none" },
        { label: "Profil ko'rinish", url: imgSuperbike[(id + 2) % imgSuperbike.length], filter: "contrast(1.08)" },
        { label: "Orqa / Detal ko'rinish", url: imgNakedStreet[(id + 1) % imgNakedStreet.length], filter: "brightness(1.05)" }
    ];

    const body = document.getElementById('detailModalBody');
    body.innerHTML = `
        <div class="detail-grid">
            <div>
                <div class="gallery-main">
                    <img id="main360Img" src="${views[0].url}" alt="${m.name}">
                    <span class="view-360-badge"><i class="fa-solid fa-rotate"></i> 360° INTERAKTIV KO'RINISH</span>
                </div>
                <div class="gallery-thumbs">
                    ${views.map((v, idx) => `
                        <button class="thumb-btn ${idx === 0 ? 'active' : ''}" onclick="change360View('${v.url}', this)">
                            <i class="fa-solid fa-camera"></i> ${v.label}
                        </button>
                    `).join('')}
                </div>
            </div>
            <div>
                <span class="sub-tag">${m.brand} • ${m.category}</span>
                <h2 style="font-family: var(--font-heading); margin-bottom: 10px;">${m.name}</h2>
                <div style="font-size: 1.6rem; font-weight: 800; color: var(--primary-red); font-family: var(--font-heading);">
                    $${m.price.toLocaleString()}
                </div>
                <table class="detail-specs-table">
                    <tr><td>Ishlab chiqarilgan yili:</td><td>${m.year}</td></tr>
                    <tr><td>Dvigatel hajmi:</td><td>${m.cc === 0 ? 'Elektr dvigatel' : m.cc + ' cm³'}</td></tr>
                    <tr><td>Maksimal quvvati:</td><td>${m.power}</td></tr>
                    <tr><td>Maksimal tezligi:</td><td>${m.topSpeed} km/soat</td></tr>
                    <tr><td>Og'irligi:</td><td>${m.weight}</td></tr>
                    <tr><td>Yoqilg'i sarfi:</td><td>${m.fuel}</td></tr>
                </table>
                <div style="display: flex; gap: 12px; margin-top: 20px;">
                    <button class="btn btn-primary" style="flex:1" onclick="addToCart(${m.id}, 'moto'); closeModal('detailModal')">
                        <i class="fa-solid fa-cart-plus"></i> Savatchaga qo'shish
                    </button>
                    <button class="btn btn-outline" onclick="quickBuy(${m.id}); closeModal('detailModal')">
                        Buyurtma berish
                    </button>
                </div>
            </div>
        </div>
    `;
    document.getElementById('detailModal').classList.add('show');
}

function change360View(url, btn) {
    const img = document.getElementById('main360Img');
    img.style.transform = 'scale(0.95)';
    setTimeout(() => {
        img.src = url;
        img.style.transform = 'scale(1)';
    }, 150);
    document.querySelectorAll('.thumb-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

// ==================== 11. COMPARE SYSTEM ====================
function toggleCompare(id) {
    if (compareList.includes(id)) {
        compareList = compareList.filter(item => item !== id);
        showNotification("Solishtirish ro'yxatidan olib tashlandi");
    } else {
        if (compareList.length >= 3) {
            showNotification("Maksimal 3 ta mototsiklni solishtirish mumkin!");
            return;
        }
        compareList.push(id);
        showNotification("Solishtirish ro'yxatiga qo'shildi");
    }
    localStorage.setItem('motoLegendCompare', JSON.stringify(compareList));
    updateCompareUI();
    renderCatalog();
}

function updateCompareUI() {
    document.getElementById('compareCount').textContent = compareList.length;
    document.getElementById('compareTextCount').textContent = compareList.length;
}

function openCompareModal() {
    const body = document.getElementById('compareModalBody');
    if (compareList.length === 0) {
        body.innerHTML = `<p style="text-align:center; padding: 30px; color: var(--text-muted);">Hozircha solishtirish uchun mototsikl tanlanmagan. Katalogdagi <i class="fa-solid fa-scale-balanced"></i> tugmasini bosing.</p>`;
    } else {
        const items = compareList.map(id => motorcycles.find(m => m.id === id));
        body.innerHTML = `
            <div style="overflow-x:auto;">
                <table class="compare-table">
                    <tr>
                        <th>Parametr</th>
                        ${items.map(m => `<th><img src="${m.img}"><br>${m.name}<br><button class="btn-text" onclick="toggleCompare(${m.id}); openCompareModal()">O'chirish</button></th>`).join('')}
                    </tr>
                    <tr><td>Brend</td>${items.map(m => `<td>${m.brand}</td>`).join('')}</tr>
                    <tr><td>Narxi</td>${items.map(m => `<td><strong>$${m.price.toLocaleString()}</strong></td>`).join('')}</tr>
                    <tr><td>Dvigatel hajmi</td>${items.map(m => `<td>${m.cc === 0 ? 'Elektr' : m.cc + ' cc'}</td>`).join('')}</tr>
                    <tr><td>Quvvati</td>${items.map(m => `<td>${m.power}</td>`).join('')}</tr>
                    <tr><td>Maksimal tezligi</td>${items.map(m => `<td><strong>${m.topSpeed} km/h</strong></td>`).join('')}</tr>
                    <tr><td>Og'irligi</td>${items.map(m => `<td>${m.weight}</td>`).join('')}</tr>
                    <tr><td>Yoqilg'i sarfi</td>${items.map(m => `<td>${m.fuel}</td>`).join('')}</tr>
                </table>
            </div>
        `;
    }
    document.getElementById('compareModal').classList.add('show');
}

// ==================== 12. CART & ORDER SYSTEM ====================
function addToCart(id, type) {
    const source = type === 'moto' ? motorcycles : accessoriesData;
    const product = source.find(p => p.id === id);
    if (!product) return;

    const existing = cart.find(c => c.id === id && c.type === type);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ id: product.id, type, name: product.name, price: product.price, img: product.img, qty: 1 });
    }

    saveCart();
    showNotification(`"${product.name}" savatchaga qo'shildi!`);
}

function quickBuy(id) {
    addToCart(id, 'moto');
    openCartModal();
    document.getElementById('orderForm').classList.remove('hidden');
}

function saveCart() {
    localStorage.setItem('motoLegendCart', JSON.stringify(cart));
    updateCartUI();
}

function updateCartUI() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById('cartCount').textContent = totalQty;

    const container = document.getElementById('cartItemsContainer');
    const footer = document.getElementById('cartFooter');

    if (cart.length === 0) {
        container.innerHTML = `<p style="text-align:center; padding: 30px; color: var(--text-muted);">Savatchangiz hozircha bo'sh.</p>`;
        footer.classList.add('hidden');
        return;
    }

    footer.classList.remove('hidden');
    container.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <img src="${item.img}" alt="${item.name}">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <span>$${item.price.toLocaleString()}</span>
            </div>
            <div class="qty-controls">
                <button class="qty-btn" onclick="changeQty(${index}, -1)">-</button>
                <span>${item.qty}</span>
                <button class="qty-btn" onclick="changeQty(${index}, 1)">+</button>
                <button class="qty-btn" style="background:var(--primary-red)" onclick="removeCartItem(${index})"><i class="fa-solid fa-trash"></i></button>
            </div>
        </div>
    `).join('');

    const totalSum = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    document.getElementById('cartTotalPrice').textContent = `$${totalSum.toLocaleString()}`;
}

function changeQty(index, delta) {
    cart[index].qty += delta;
    if (cart[index].qty <= 0) cart.splice(index, 1);
    saveCart();
}

function removeCartItem(index) {
    cart.splice(index, 1);
    saveCart();
}

function openCartModal() {
    updateCartUI();
    document.getElementById('cartModal').classList.add('show');
}

function toggleOrderForm() {
    document.getElementById('orderForm').classList.toggle('hidden');
}

document.getElementById('orderForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('orderName').value;
    cart = [];
    saveCart();
    closeModal('cartModal');
    document.getElementById('orderForm').reset();
    document.getElementById('orderForm').classList.add('hidden');
    showNotification(`Rahmat, ${name}! Buyurtmangiz qabul qilindi. Operatorimiz tez orada bog'lanadi.`);
});

// ==================== 13. TEST DRIVE & AUTH ====================
document.getElementById('testDriveForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('tdName').value;
    const moto = document.getElementById('tdMoto').value;
    e.target.reset();
    showNotification(`Tabriklaymiz ${name}! ${moto} uchun Test Drive arizangiz tasdiqlandi.`);
});

function openServiceModal() {
    document.getElementById('test-drive').scrollIntoView({ behavior: 'smooth' });
    showNotification("Texnik xizmat uchun quyidagi forma orqali ariza qoldiring.");
}

let isRegisterMode = false;
function openAuthModal() {
    if (currentUser) {
        if (confirm(`${currentUser.name}, tizimdan chiqishni xohlaysizmi?`)) {
            currentUser = null;
            localStorage.removeItem('motoLegendUser');
            updateAuthUI();
            showNotification("Tizimdan chiqdingiz");
        }
        return;
    }
    document.getElementById('authModal').classList.add('show');
}

function switchAuthTab(mode, btn) {
    document.querySelectorAll('.auth-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    isRegisterMode = mode === 'register';
    document.getElementById('regNameGroup').classList.toggle('hidden', !isRegisterMode);
    document.getElementById('authSubmitBtn').textContent = isRegisterMode ? "Ro‘yxatdan o‘tish" : "Tizimga kirish";
}

document.getElementById('authForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('authEmail').value;
    const name = isRegisterMode ? document.getElementById('authName').value : email.split('@')[0];
    currentUser = { name, email };
    localStorage.setItem('motoLegendUser', JSON.stringify(currentUser));
    updateAuthUI();
    closeModal('authModal');
    showNotification(`Xush kelibsiz, ${name}!`);
});

function updateAuthUI() {
    const btn = document.getElementById('authBtn');
    if (currentUser) {
        btn.innerHTML = `<i class="fa-solid fa-user-check"></i> <span>${currentUser.name}</span>`;
    } else {
        btn.innerHTML = `<i class="fa-regular fa-user"></i> <span>Kirish</span>`;
    }
}

// ==================== 14. FAQ & HELPERS ====================
function setupFAQ() {
    document.querySelectorAll('.faq-question').forEach(q => {
        q.addEventListener('click', () => {
            q.parentElement.classList.toggle('open');
        });
    });
}

function closeModal(id) {
    document.getElementById(id).classList.remove('show');
}

window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('show');
    }
};

function showNotification(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3500);
}