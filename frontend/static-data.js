// Zambia Green Spaces - National Dataset
// Covers: National Parks, Kitwe, Ndola, Lusaka, Livingstone, Chipata, Kasama
const STATIC_GREEN_SPACES_DATA = {
    "type": "FeatureCollection",
    "features": [

        // ===================================================
        // ZAMBIA NATIONAL PARKS (20)
        // ===================================================
        {
            "type": "Feature",
            "properties": {
                "id": 201,
                "name": "South Luangwa National Park",
                "type": "national_park",
                "ward": "Eastern Province",
                "city": "Mfuwe",
                "province": "Eastern",
                "area_sq_m": 9050000000,
                "ndvi_value": 0.74,
                "description": "One of Africa's greatest wildlife sanctuaries, famous for walking safaris and leopard sightings. Home to hippos, elephants, lions, and over 400 bird species.",
                "wildlife": ["Leopard", "Lion", "Elephant", "Hippo", "Buffalo", "Wild Dog"],
                "facilities": ["Safari Lodge", "Walking Trails", "Game Drives", "Bird Watching"],
                "established": 1972,
                "image_url": "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [31.9000, -13.0000] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 202,
                "name": "Kafue National Park",
                "type": "national_park",
                "ward": "Central/Western Province",
                "city": "Kafue",
                "province": "Central",
                "area_sq_m": 22400000000,
                "ndvi_value": 0.71,
                "description": "Zambia's largest national park and one of the largest in Africa. Diverse habitats from miombo woodland to floodplains support exceptional biodiversity.",
                "wildlife": ["Cheetah", "Lion", "Leopard", "Wild Dog", "Red Lechwe", "Sitatunga"],
                "facilities": ["Game Drives", "Bush Camps", "Fishing", "Bird Watching"],
                "established": 1950,
                "image_url": "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [26.0000, -14.5000] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 203,
                "name": "Lower Zambezi National Park",
                "type": "national_park",
                "ward": "Lusaka Province",
                "city": "Chirundu",
                "province": "Lusaka",
                "area_sq_m": 4092000000,
                "ndvi_value": 0.68,
                "description": "A pristine wilderness along the Zambezi River, offering canoeing safaris and spectacular views of Zimbabwe's Mana Pools across the river.",
                "wildlife": ["Elephant", "Buffalo", "Lion", "Leopard", "Crocodile", "Hippo"],
                "facilities": ["Canoe Safaris", "Game Drives", "Fishing", "Luxury Camps"],
                "established": 1983,
                "image_url": "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [29.3000, -15.5000] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 204,
                "name": "Mosi-oa-Tunya National Park",
                "type": "national_park",
                "ward": "Livingstone",
                "city": "Livingstone",
                "province": "Southern",
                "area_sq_m": 66000000,
                "ndvi_value": 0.65,
                "description": "Home to Victoria Falls â€” one of the Seven Natural Wonders of the World. The park protects the falls and surrounding wildlife including white rhino.",
                "wildlife": ["White Rhino", "Elephant", "Zebra", "Giraffe", "Hippo", "Crocodile"],
                "facilities": ["Victoria Falls Viewpoint", "Rhino Sanctuary", "Walking Trails", "Rafting"],
                "established": 1972,
                "image_url": "https://images.unsplash.com/photo-1482862549707-f63cb32c5fd9?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [25.8600, -17.9200] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 205,
                "name": "North Luangwa National Park",
                "type": "national_park",
                "ward": "Muchinga Province",
                "city": "Mpika",
                "province": "Muchinga",
                "area_sq_m": 4636000000,
                "ndvi_value": 0.76,
                "description": "A remote and pristine wilderness, famous for walking safaris. Access is restricted to protect its unspoiled character and large buffalo herds.",
                "wildlife": ["Buffalo", "Elephant", "Lion", "Leopard", "Cookson's Wildebeest"],
                "facilities": ["Walking Safaris", "Remote Bush Camps"],
                "established": 1986,
                "image_url": "https://images.unsplash.com/photo-1475113548554-5a36f1f523d6?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [32.2000, -11.8000] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 206,
                "name": "Liuwa Plain National Park",
                "type": "national_park",
                "ward": "Western Province",
                "city": "Kalabo",
                "province": "Western",
                "area_sq_m": 3660000000,
                "ndvi_value": 0.58,
                "description": "Home to the second largest wildebeest migration in Africa. The vast floodplains support extraordinary concentrations of wildlife including cheetah.",
                "wildlife": ["Wildebeest", "Cheetah", "Hyena", "Tsessebe", "Wild Dog", "Pelican"],
                "facilities": ["Game Drives", "Camping", "Bird Watching"],
                "established": 1972,
                "image_url": "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [22.5000, -14.8000] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 207,
                "name": "Lochinvar National Park",
                "type": "national_park",
                "ward": "Southern Province",
                "city": "Monze",
                "province": "Southern",
                "area_sq_m": 410000000,
                "ndvi_value": 0.60,
                "description": "A Ramsar wetland site on the Kafue Flats, internationally recognised for its birdlife with over 420 species including the wattled crane.",
                "wildlife": ["Kafue Lechwe", "Wattled Crane", "Hippo", "Zebra", "Buffalo"],
                "facilities": ["Bird Watching", "Game Drives", "Research Station"],
                "established": 1972,
                "image_url": "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [27.2500, -15.9800] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 208,
                "name": "Blue Lagoon National Park",
                "type": "national_park",
                "ward": "Central Province",
                "city": "Lusaka",
                "province": "Central",
                "area_sq_m": 745000000,
                "ndvi_value": 0.55,
                "description": "Located on the Kafue Flats, this seasonal wetland park is an important habitat for Kafue lechwe and migratory birds.",
                "wildlife": ["Kafue Lechwe", "Zebra", "Wildebeest", "Waterfowl"],
                "facilities": ["Game Drives", "Bird Watching"],
                "established": 1972,
                "image_url": "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [27.4500, -15.1800] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 209,
                "name": "Lavushi Manda National Park",
                "type": "national_park",
                "ward": "Muchinga Province",
                "city": "Mpika",
                "province": "Muchinga",
                "area_sq_m": 1500000000,
                "ndvi_value": 0.79,
                "description": "A remote highland park with beautiful miombo woodland, rocky outcrops, and streams. Rich in birdlife and mammals including sable antelope.",
                "wildlife": ["Sable Antelope", "Roan Antelope", "Leopard", "Elephant"],
                "facilities": ["Hiking", "Camping"],
                "established": 1972,
                "image_url": "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [30.7000, -12.5000] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 210,
                "name": "Kasanka National Park",
                "type": "national_park",
                "ward": "Central Province",
                "city": "Serenje",
                "province": "Central",
                "area_sq_m": 390000000,
                "ndvi_value": 0.80,
                "description": "Famous for the world's largest mammal migration â€” millions of straw-coloured fruit bats arrive between October and December. Also home to sitatunga and shoebill stork.",
                "wildlife": ["Fruit Bats", "Sitatunga", "Shoebill Stork", "Elephant", "Hippo"],
                "facilities": ["Bat Migration Viewing", "Bird Watching", "Canoe Trips", "Treehouse Hides"],
                "established": 1972,
                "image_url": "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [30.2000, -12.5500] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 211,
                "name": "Bangweulu Wetlands",
                "type": "national_park",
                "ward": "Luapula Province",
                "city": "Samfya",
                "province": "Luapula",
                "area_sq_m": 6000000000,
                "ndvi_value": 0.62,
                "description": "A vast wilderness of lakes, swamps, and grasslands. The only place in the world where you can reliably see the shoebill stork in its natural habitat.",
                "wildlife": ["Shoebill Stork", "Black Lechwe", "Hippo", "Crocodile", "Waterfowl"],
                "facilities": ["Shoebill Tracking", "Boat Tours", "Bird Watching", "Community Camps"],
                "established": 1960,
                "image_url": "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [29.7500, -11.5000] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 212,
                "name": "Sumbu National Park",
                "type": "national_park",
                "ward": "Northern Province",
                "city": "Mpulungu",
                "province": "Northern",
                "area_sq_m": 2020000000,
                "ndvi_value": 0.72,
                "description": "Situated on the shores of Lake Tanganyika, the world's second deepest lake. Excellent snorkelling, fishing, and wildlife viewing.",
                "wildlife": ["Elephant", "Buffalo", "Lion", "Leopard", "Nile Crocodile", "Cichlid Fish"],
                "facilities": ["Lake Tanganyika Beach", "Snorkelling", "Fishing", "Game Drives"],
                "established": 1972,
                "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [30.4800, -8.5500] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 213,
                "name": "Sioma Ngwezi National Park",
                "type": "national_park",
                "ward": "Western Province",
                "city": "Sesheke",
                "province": "Western",
                "area_sq_m": 5276000000,
                "ndvi_value": 0.66,
                "description": "One of Zambia's least visited but most wildlife-rich parks. Borders Botswana and Angola, forming part of the KAZA transfrontier conservation area.",
                "wildlife": ["Elephant", "Lion", "Leopard", "Wild Dog", "Roan Antelope", "Sable"],
                "facilities": ["Game Drives", "Camping"],
                "established": 1972,
                "image_url": "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [23.5000, -17.0000] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 214,
                "name": "West Lunga National Park",
                "type": "national_park",
                "ward": "North-Western Province",
                "city": "Kasempa",
                "province": "North-Western",
                "area_sq_m": 1684000000,
                "ndvi_value": 0.77,
                "description": "A remote and largely unexplored park with dense miombo woodland, rivers, and waterfalls. Rich in birdlife and large mammals.",
                "wildlife": ["Elephant", "Buffalo", "Leopard", "Sitatunga", "Red River Hog"],
                "facilities": ["Camping", "Fishing"],
                "established": 1972,
                "image_url": "https://images.unsplash.com/photo-1475113548554-5a36f1f523d6?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [24.5000, -13.1000] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 215,
                "name": "Lukusuzi National Park",
                "type": "national_park",
                "ward": "Eastern Province",
                "city": "Chipata",
                "province": "Eastern",
                "area_sq_m": 2720000000,
                "ndvi_value": 0.70,
                "description": "A remote wilderness in Eastern Province with miombo woodland and grassland. Important corridor for wildlife moving between South Luangwa and Malawi.",
                "wildlife": ["Elephant", "Buffalo", "Lion", "Sable Antelope", "Kudu"],
                "facilities": ["Camping", "Game Drives"],
                "established": 1972,
                "image_url": "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [33.0000, -12.5000] }
        },

        // ===================================================
        // LUSAKA GREEN SPACES (10)
        // ===================================================
        {
            "type": "Feature",
            "properties": {
                "id": 301,
                "name": "Lusaka National Park",
                "type": "national_park",
                "ward": "Lusaka South",
                "city": "Lusaka",
                "province": "Lusaka",
                "area_sq_m": 67000000,
                "ndvi_value": 0.60,
                "description": "Zambia's newest national park, located just outside the capital. Home to rhino, giraffe, zebra, and many antelope species. Perfect for a day trip from Lusaka.",
                "wildlife": ["White Rhino", "Giraffe", "Zebra", "Impala", "Warthog", "Vervet Monkey"],
                "facilities": ["Game Drives", "Picnic Sites", "Rhino Sanctuary", "Visitor Centre"],
                "established": 2015,
                "image_url": "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [28.3600, -15.5200] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 302,
                "name": "Munda Wanga Environmental Park",
                "type": "botanical_garden",
                "ward": "Chilanga",
                "city": "Lusaka",
                "province": "Lusaka",
                "area_sq_m": 220000,
                "ndvi_value": 0.68,
                "description": "A wildlife sanctuary and botanical garden on the outskirts of Lusaka. Popular with families and school groups, with rescued animals and beautiful gardens.",
                "wildlife": ["Lion", "Crocodile", "Monkey", "Various Antelope", "Birds"],
                "facilities": ["Zoo", "Botanical Garden", "Picnic Area", "Education Centre"],
                "established": 1954,
                "image_url": "https://images.unsplash.com/photo-1558905617-1538b4512e80?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [28.2900, -15.5600] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 303,
                "name": "Lusaka City Park",
                "type": "municipal_park",
                "ward": "City Centre",
                "city": "Lusaka",
                "province": "Lusaka",
                "area_sq_m": 85000,
                "ndvi_value": 0.52,
                "description": "The main public park in Lusaka's city centre. A green oasis in the urban environment with walking paths, benches, and open lawns.",
                "wildlife": [],
                "facilities": ["Walking Paths", "Benches", "Open Lawns", "Fountain"],
                "image_url": "https://images.unsplash.com/photo-1625244724107-a73d34d69344?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [28.2833, -15.4166] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 304,
                "name": "Lusaka Botanic Garden",
                "type": "botanical_garden",
                "ward": "Longacres",
                "city": "Lusaka",
                "province": "Lusaka",
                "area_sq_m": 400000,
                "ndvi_value": 0.72,
                "description": "A research botanical garden managed by the Forestry Department. Contains Zambia's most diverse collection of indigenous and exotic plant species.",
                "wildlife": ["Birds", "Butterflies", "Small Mammals"],
                "facilities": ["Plant Collections", "Research Facilities", "Walking Trails", "Herbarium"],
                "image_url": "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [28.3100, -15.4300] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 305,
                "name": "Foxdale Forest",
                "type": "urban_forest",
                "ward": "Foxdale",
                "city": "Lusaka",
                "province": "Lusaka",
                "area_sq_m": 320000,
                "ndvi_value": 0.64,
                "description": "A protected urban forest in the Foxdale residential area. Important for air quality, bird habitat, and providing a natural buffer in the city.",
                "wildlife": ["Birds", "Vervet Monkey", "Small Reptiles"],
                "facilities": ["Walking Trails"],
                "image_url": "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [28.2700, -15.4000] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 306,
                "name": "Lilayi Lodge & Elephant Nursery",
                "type": "wildlife_sanctuary",
                "ward": "Lusaka South",
                "city": "Lusaka",
                "province": "Lusaka",
                "area_sq_m": 500000,
                "ndvi_value": 0.58,
                "description": "A working elephant orphanage and conservation centre just outside Lusaka. Visitors can watch elephant feeding and learn about conservation.",
                "wildlife": ["Orphaned Elephants", "Various Antelope", "Birds"],
                "facilities": ["Elephant Viewing", "Conservation Education", "Lodge"],
                "image_url": "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [28.3200, -15.5000] }
        },

        // ===================================================
        // LIVINGSTONE GREEN SPACES (6)
        // ===================================================
        {
            "type": "Feature",
            "properties": {
                "id": 401,
                "name": "Victoria Falls",
                "type": "natural_wonder",
                "ward": "Livingstone",
                "city": "Livingstone",
                "province": "Southern",
                "area_sq_m": 500000,
                "ndvi_value": 0.70,
                "description": "One of the Seven Natural Wonders of the World. The Zambezi River plunges 108 metres creating a spray visible from 50km away. Known locally as Mosi-oa-Tunya â€” The Smoke That Thunders.",
                "wildlife": ["Hippo", "Crocodile", "Vervet Monkey", "Baboon", "Water Birds"],
                "facilities": ["Viewpoints", "Rainforest Walk", "Bungee Jumping", "Rafting", "Helicopter Tours"],
                "image_url": "https://images.unsplash.com/photo-1482862549707-f63cb32c5fd9?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [25.8567, -17.9243] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 402,
                "name": "Livingstone Island",
                "type": "natural_wonder",
                "ward": "Livingstone",
                "city": "Livingstone",
                "province": "Southern",
                "area_sq_m": 50000,
                "ndvi_value": 0.65,
                "description": "The island from which David Livingstone first saw Victoria Falls. Accessible by boat, with the famous Devil's Pool natural infinity pool on the edge of the falls.",
                "wildlife": ["Hippo", "Crocodile", "Fish Eagles"],
                "facilities": ["Devil's Pool Swimming", "Guided Tours", "Picnic"],
                "image_url": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [25.8550, -17.9280] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 403,
                "name": "Maramba River Lodge Forest",
                "type": "riverine_forest",
                "ward": "Livingstone",
                "city": "Livingstone",
                "province": "Southern",
                "area_sq_m": 180000,
                "ndvi_value": 0.73,
                "description": "Dense riverine forest along the Maramba River. Rich in bird species and home to vervet monkeys and baboons. Popular for bird watching and nature walks.",
                "wildlife": ["Vervet Monkey", "Baboon", "Birds", "Monitor Lizard"],
                "facilities": ["Bird Watching", "Walking Trails"],
                "image_url": "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [25.8700, -17.8800] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 404,
                "name": "Livingstone Museum Gardens",
                "type": "municipal_park",
                "ward": "Livingstone Centre",
                "city": "Livingstone",
                "province": "Southern",
                "area_sq_m": 25000,
                "ndvi_value": 0.50,
                "description": "The gardens surrounding Zambia's oldest and largest museum. Well maintained green space in the heart of Livingstone town.",
                "wildlife": [],
                "facilities": ["Museum", "Gardens", "Picnic Area"],
                "image_url": "https://images.unsplash.com/photo-1625244724107-a73d34d69344?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [25.8550, -17.8600] }
        },

        // ===================================================
        // CHIPATA GREEN SPACES (3)
        // ===================================================
        {
            "type": "Feature",
            "properties": {
                "id": 501,
                "name": "Chipata City Park",
                "type": "municipal_park",
                "ward": "City Centre",
                "city": "Chipata",
                "province": "Eastern",
                "area_sq_m": 35000,
                "ndvi_value": 0.48,
                "description": "The main public park in Chipata, gateway city to South Luangwa National Park. A community gathering space with shade trees and open areas.",
                "wildlife": [],
                "facilities": ["Walking Paths", "Benches", "Open Lawns"],
                "image_url": "https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [32.6453, -13.6421] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 502,
                "name": "Mchinji Road Forest Reserve",
                "type": "forest_reserve",
                "ward": "Chipata East",
                "city": "Chipata",
                "province": "Eastern",
                "area_sq_m": 2500000,
                "ndvi_value": 0.76,
                "description": "A miombo woodland forest reserve on the outskirts of Chipata near the Malawi border. Important for watershed protection and local biodiversity.",
                "wildlife": ["Birds", "Small Mammals", "Reptiles"],
                "facilities": ["Hiking Trails"],
                "image_url": "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [32.7000, -13.6000] }
        },

        // ===================================================
        // KASAMA GREEN SPACES (3)
        // ===================================================
        {
            "type": "Feature",
            "properties": {
                "id": 601,
                "name": "Chishimba Falls",
                "type": "natural_wonder",
                "ward": "Kasama District",
                "city": "Kasama",
                "province": "Northern",
                "area_sq_m": 150000,
                "ndvi_value": 0.78,
                "description": "A series of three spectacular waterfalls on the Luombe River near Kasama. Set in dense riverine forest, they are considered sacred by local communities.",
                "wildlife": ["Birds", "Butterflies", "Small Mammals"],
                "facilities": ["Viewpoints", "Swimming Pools", "Picnic Areas", "Camping"],
                "image_url": "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [31.1800, -10.1500] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 602,
                "name": "Kasama Botanical Gardens",
                "type": "botanical_garden",
                "ward": "Kasama Town",
                "city": "Kasama",
                "province": "Northern",
                "area_sq_m": 120000,
                "ndvi_value": 0.66,
                "description": "A botanical research garden in Kasama maintaining collections of Northern Province flora. Important for plant conservation and education.",
                "wildlife": ["Birds", "Butterflies"],
                "facilities": ["Plant Collections", "Walking Paths", "Research Facilities"],
                "image_url": "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [31.1300, -10.2100] }
        },

        // ===================================================
        // KITWE GREEN SPACES (26)
        // ===================================================
        {
            "type": "Feature",
            "properties": {
                "id": 1,
                "name": "Freedom Park",
                "type": "municipal_park",
                "ward": "City Centre",
                "city": "Kitwe",
                "province": "Copperbelt",
                "area_sq_m": 45000,
                "ndvi_value": 0.62,
                "description": "One of Kitwe's main public parks in the city centre. A popular gathering spot with open lawns, shade trees, and walking paths.",
                "wildlife": ["Birds", "Squirrels"],
                "facilities": ["Walking Paths", "Benches", "Open Lawns", "Children's Play Area"],
                "image_url": "https://images.unsplash.com/photo-1625244724107-a73d34d69344?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [28.21551, -12.80693] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 2,
                "name": "Kitwe Playing Fields",
                "type": "sports_recreation",
                "ward": "City Centre",
                "city": "Kitwe",
                "province": "Copperbelt",
                "area_sq_m": 65000,
                "ndvi_value": 0.35,
                "description": "Large sports and recreation grounds in the heart of Kitwe. Used for football, athletics, and community events.",
                "wildlife": [],
                "facilities": ["Football Pitches", "Athletics Track", "Changing Rooms"],
                "image_url": "https://images.unsplash.com/photo-1589487391730-58f20eb2c308?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [28.21822, -12.79229] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 3,
                "name": "Zambezi Way Park",
                "type": "neighborhood_park",
                "ward": "Riverside",
                "city": "Kitwe",
                "province": "Copperbelt",
                "area_sq_m": 28000,
                "ndvi_value": 0.55,
                "description": "A quiet neighbourhood park in the Riverside ward, popular with families and joggers.",
                "wildlife": ["Birds"],
                "facilities": ["Walking Paths", "Benches"],
                "image_url": "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [28.23229, -12.79260] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 4,
                "name": "Fyapakale Park",
                "type": "neighborhood_park",
                "ward": "Riverside",
                "city": "Kitwe",
                "province": "Copperbelt",
                "area_sq_m": 32000,
                "ndvi_value": 0.58,
                "description": "A well-maintained neighbourhood park with mature trees and open lawns.",
                "wildlife": ["Birds"],
                "facilities": ["Walking Paths", "Benches", "Open Lawns"],
                "image_url": "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [28.23458, -12.79800] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 5,
                "name": "Burrum Park",
                "type": "neighborhood_park",
                "ward": "Parklands",
                "city": "Kitwe",
                "province": "Copperbelt",
                "area_sq_m": 22000,
                "ndvi_value": 0.51,
                "description": "A community park in the Parklands area, providing green space for residents.",
                "wildlife": ["Birds"],
                "facilities": ["Open Lawns", "Benches"],
                "image_url": "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [28.243056, -12.802083] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 6,
                "name": "Kew Gardens Park",
                "type": "neighborhood_park",
                "ward": "Parklands",
                "city": "Kitwe",
                "province": "Copperbelt",
                "area_sq_m": 19000,
                "ndvi_value": 0.56,
                "description": "A well-vegetated park in Parklands with a variety of trees and shrubs.",
                "wildlife": ["Birds", "Butterflies"],
                "facilities": ["Walking Paths", "Benches"],
                "image_url": "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [28.232778, -12.803889] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 7,
                "name": "Garden Park Stadium",
                "type": "sports_recreation",
                "ward": "City Centre",
                "city": "Kitwe",
                "province": "Copperbelt",
                "area_sq_m": 28000,
                "ndvi_value": 0.32,
                "description": "A sports stadium and recreation ground in Kitwe's city centre.",
                "wildlife": [],
                "facilities": ["Stadium", "Sports Grounds"],
                "image_url": "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [28.219722, -12.791389] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 8,
                "name": "Cheswa Park",
                "type": "neighborhood_park",
                "ward": "Parklands",
                "city": "Kitwe",
                "province": "Copperbelt",
                "area_sq_m": 15000,
                "ndvi_value": 0.53,
                "description": "A small neighbourhood park providing green space in the Parklands area.",
                "wildlife": ["Birds"],
                "facilities": ["Open Lawns", "Benches"],
                "image_url": "https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [28.2250, -12.8080] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 9,
                "name": "Kitwe Stream",
                "type": "tributary_stream",
                "ward": "Riverside",
                "city": "Kitwe",
                "province": "Copperbelt",
                "area_sq_m": 15000,
                "ndvi_value": 0.22,
                "description": "A tributary stream running through Kitwe, supporting riparian vegetation and urban biodiversity.",
                "wildlife": ["Fish", "Birds", "Frogs"],
                "facilities": [],
                "image_url": "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [28.25811, -12.80936] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 10,
                "name": "Kafue River",
                "type": "major_river",
                "ward": "Riverside",
                "city": "Kitwe",
                "province": "Copperbelt",
                "area_sq_m": 185000,
                "ndvi_value": 0.10,
                "description": "Zambia's longest river, passing through Kitwe. The Kafue River is vital for water supply, fishing, and supports rich riverside ecosystems.",
                "wildlife": ["Hippo", "Crocodile", "Fish", "Kingfisher", "Heron"],
                "facilities": ["Fishing Access Points"],
                "image_url": "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [28.250756572152678, -12.825001678275749] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 11,
                "name": "Mindolo Dam",
                "type": "dam_lake",
                "ward": "Mindolo",
                "city": "Kitwe",
                "province": "Copperbelt",
                "area_sq_m": 425000,
                "ndvi_value": 0.08,
                "description": "A large dam and reservoir providing water to Kitwe. The surrounding area supports waterfowl and fishing activities.",
                "wildlife": ["Waterfowl", "Fish Eagles", "Herons", "Fish"],
                "facilities": ["Fishing", "Boating"],
                "image_url": "https://images.unsplash.com/photo-1439066615861-d1af74d74000?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [28.14111998142754, -12.790960190352685] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 12,
                "name": "Mwekwera Falls",
                "type": "waterfall_lake",
                "ward": "Mwekwera",
                "city": "Kitwe",
                "province": "Copperbelt",
                "area_sq_m": 95000,
                "ndvi_value": 0.18,
                "description": "A scenic waterfall and lake on the outskirts of Kitwe. A recreational destination for local residents.",
                "wildlife": ["Birds", "Fish"],
                "facilities": ["Picnic Areas", "Swimming"],
                "image_url": "https://images.unsplash.com/photo-1482862549707-f63cb32c5fd9?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [28.358938982476428, -12.828180654957118] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 13,
                "name": "Chembe Bird Sanctuary Lake",
                "type": "lake_wetland",
                "ward": "Chembe",
                "city": "Kitwe",
                "province": "Copperbelt",
                "area_sq_m": 285000,
                "ndvi_value": 0.25,
                "description": "A protected bird sanctuary lake near Kitwe. Home to numerous waterbird species and an important wetland habitat.",
                "wildlife": ["Herons", "Egrets", "Kingfishers", "Ducks", "Fish Eagles"],
                "facilities": ["Bird Watching", "Walking Trails"],
                "image_url": "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [27.993929731853243, -12.832010423511084] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 22,
                "name": "Nkana Golf Club",
                "type": "golf_course_18hole",
                "ward": "Nkana West",
                "city": "Kitwe",
                "province": "Copperbelt",
                "area_sq_m": 485000,
                "ndvi_value": 0.42,
                "description": "One of Zambia's oldest and most prestigious golf clubs, established during the copper mining era. The well-maintained course covers nearly 50 hectares.",
                "wildlife": ["Birds", "Monitor Lizard", "Small Mammals"],
                "facilities": ["18-Hole Golf Course", "Clubhouse", "Pro Shop", "Bar & Restaurant"],
                "image_url": "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [28.17966, -12.82881] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 24,
                "name": "Savanna Woodlands",
                "type": "miombo_woodland",
                "ward": "Surrounding Area",
                "city": "Kitwe",
                "province": "Copperbelt",
                "area_sq_m": 1250000,
                "ndvi_value": 0.82,
                "description": "Extensive miombo woodland on the outskirts of Kitwe. This is the dominant vegetation type of central Africa and supports a rich diversity of plants, birds, and mammals.",
                "wildlife": ["Birds", "Small Mammals", "Reptiles", "Insects"],
                "facilities": ["Hiking"],
                "image_url": "https://images.unsplash.com/photo-1475113548554-5a36f1f523d6?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [28.25, -12.85] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 26,
                "name": "CBU Nature Park",
                "type": "university_nature_park",
                "ward": "Riverside",
                "city": "Kitwe",
                "province": "Copperbelt",
                "area_sq_m": 125000,
                "ndvi_value": 0.74,
                "description": "A nature park on the grounds of the Copperbelt University. Used for environmental research, education, and biodiversity conservation.",
                "wildlife": ["Birds", "Small Mammals", "Reptiles", "Insects"],
                "facilities": ["Research Trails", "Education Centre", "Bird Watching"],
                "image_url": "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [28.239010623101414, -12.80234209672651] }
        },

        // ===================================================
        // NDOLA GREEN SPACES (12)
        // ===================================================
        {
            "type": "Feature",
            "properties": {
                "id": 101,
                "name": "Ndola Golf Club",
                "type": "golf_course_18hole",
                "ward": "Ndola Central",
                "city": "Ndola",
                "province": "Copperbelt",
                "area_sq_m": 350000,
                "ndvi_value": 0.38,
                "description": "A historic golf club in Ndola established during the colonial era. The course is set within mature trees and provides a green corridor through the city.",
                "wildlife": ["Birds", "Small Mammals"],
                "facilities": ["18-Hole Golf Course", "Clubhouse", "Bar & Restaurant"],
                "image_url": "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [28.6400, -12.9750] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 103,
                "name": "Itawa Springs Reserve",
                "type": "forest",
                "ward": "Itawa",
                "city": "Ndola",
                "province": "Copperbelt",
                "area_sq_m": 120000,
                "ndvi_value": 0.75,
                "description": "A protected forest reserve around natural springs in Ndola. Important for groundwater recharge and biodiversity conservation.",
                "wildlife": ["Birds", "Small Mammals", "Butterflies"],
                "facilities": ["Walking Trails", "Picnic Areas"],
                "image_url": "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [28.6650, -13.0100] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 106,
                "name": "Dag HammarskjÃ¶ld Memorial Site",
                "type": "municipal_park",
                "ward": "HammarskjÃ¶ld",
                "city": "Ndola",
                "province": "Copperbelt",
                "area_sq_m": 90000,
                "ndvi_value": 0.72,
                "description": "A memorial park marking the crash site of UN Secretary-General Dag HammarskjÃ¶ld in 1961. Set in natural woodland, it is a place of historical significance and quiet reflection.",
                "wildlife": ["Birds", "Small Mammals"],
                "facilities": ["Memorial", "Walking Paths", "Visitor Information"],
                "image_url": "https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [28.5200, -12.9780] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 107,
                "name": "Ndola Boating Club Lake",
                "type": "dam_lake",
                "ward": "Itawa",
                "city": "Ndola",
                "province": "Copperbelt",
                "area_sq_m": 150000,
                "ndvi_value": 0.12,
                "description": "A recreational lake used for boating, fishing, and water sports by Ndola residents.",
                "wildlife": ["Waterfowl", "Fish", "Herons"],
                "facilities": ["Boating", "Fishing", "Clubhouse"],
                "image_url": "https://images.unsplash.com/photo-1439066615861-d1af74d74000?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [28.6550, -13.0200] }
        },
        {
            "type": "Feature",
            "properties": {
                "id": 112,
                "name": "Mapepe Woodland",
                "type": "forest",
                "ward": "Kavu",
                "city": "Ndola",
                "province": "Copperbelt",
                "area_sq_m": 280000,
                "ndvi_value": 0.78,
                "description": "A protected woodland reserve on the outskirts of Ndola. Important for biodiversity and as a green buffer for the city.",
                "wildlife": ["Birds", "Small Mammals", "Reptiles"],
                "facilities": ["Hiking Trails"],
                "image_url": "https://images.unsplash.com/photo-1482862549707-f63cb32c5fd9?q=80&w=600&auto=format&fit=crop"
            },
            "geometry": { "type": "Point", "coordinates": [28.6950, -12.9900] }
        }
    ]
};


// Function to simulate API call for static deployment
window.getStaticGreenSpaces = function() {
    return Promise.resolve(STATIC_GREEN_SPACES_DATA);
};
