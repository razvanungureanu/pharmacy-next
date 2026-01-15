import { db } from "./firebase";
import { collection, addDoc, writeBatch, doc } from "firebase/firestore";

const UK_PHARMACIES = [
    // Central London
    { name: "Boots Pharmacy - Piccadilly", address: "12-14 Piccadilly, London W1J 0DP", contact: "020 7734 6126", lat: 51.5101, lng: -0.1342 },
    { name: "Superdrug Pharmacy - The Strand", address: "49-50 Strand, London WC2N 5LN", contact: "020 7839 6523", lat: 51.5097, lng: -0.1235 },
    { name: "Lloyds Pharmacy - Holborn", address: "15 Southampton Row, London WC1B 5HA", contact: "020 7405 1195", lat: 51.5186, lng: -0.1213 },
    { name: "Green Light Pharmacy", address: "65 Euston Rd, London NW1 2QS", contact: "020 7387 3233", lat: 51.5284, lng: -0.1278 },
    { name: "John Bell & Croyden", address: "50-54 Wigmore St, London W1U 2AU", contact: "020 7935 5555", lat: 51.5165, lng: -0.1511 },

    // North London
    { name: "Camden Pharmacy", address: "23 Camden High St, London NW1 7JE", contact: "020 7387 3421", lat: 51.5342, lng: -0.1385 },
    { name: "Holloway Community Pharmacy", address: "288 Holloway Rd, London N7 6NJ", contact: "020 7607 1051", lat: 51.5546, lng: -0.1132 },
    { name: "Angel Pharmacy", address: "35 Islington High St, London N1 9LH", contact: "020 7837 0909", lat: 51.5323, lng: -0.1062 },

    // East London
    { name: "Shoreditch Pharmacy", address: "107 Shoreditch High St, London E1 6JN", contact: "020 7739 6223", lat: 51.5262, lng: -0.0782 },
    { name: "Whitechapel Pharmacy", address: "250 Whitechapel Rd, London E1 1BJ", contact: "020 7247 1144", lat: 51.5195, lng: -0.0598 },
    { name: "Canary Wharf Pharmacy", address: "Unit 2, Cabot Place, London E14 4QS", contact: "020 7513 0777", lat: 51.5049, lng: -0.0194 },

    // South London
    { name: "Westbury Chemist", address: "88-90 Streatham High Rd, London SW16 1BS", contact: "020 8769 1803", lat: 51.4363, lng: -0.1305 },
    { name: "Brixton Pharmacy", address: "12 Brixton Station Rd, London SW9 8PD", contact: "020 7733 1354", lat: 51.4624, lng: -0.1147 },
    { name: "Waterloo Health Center", address: "5 Lower Marsh, London SE1 7RJ", contact: "020 7928 2068", lat: 51.5022, lng: -0.1118 },

    // West London
    { name: "Kensington Pharmacy", address: "135 Kensington High St, London W8 6SU", contact: "020 7937 4531", lat: 51.5015, lng: -0.1923 },
    { name: "Notting Hill Pharmacy", address: "12 Pembridge Rd, London W11 3HL", contact: "020 7229 3217", lat: 51.5091, lng: -0.1983 },
    { name: "Chelsea Pharmacy", address: "61-63 King's Rd, London SW3 4NT", contact: "020 7730 2999", lat: 51.4907, lng: -0.1589 },

    // England - Regions
    { name: "Boots - Manchester Market St", address: "32 Market St, Manchester M1 1PL", contact: "0161 832 6533", lat: 53.4816, lng: -2.2424 },
    { name: "CAMEOLORD Pharmacy - Manchester", address: "7 Oxford St, Manchester M1 4PB", contact: "0161 236 1445", lat: 53.4756, lng: -2.2415 },

    { name: "Boots - Birmingham High St", address: "66 High St, Birmingham B4 7TA", contact: "0121 212 1330", lat: 52.4797, lng: -1.8943 },
    { name: "Kings Pharmacy - Birmingham", address: "1206 Cotteridge, Birmingham B30 2SZ", contact: "0121 458 2963", lat: 52.4132, lng: -1.9324 },

    { name: "Leeds City Pharmacy", address: "198 Chapeltown Rd, Leeds LS7 4HZ", contact: "0113 262 3386", lat: 53.8163, lng: -1.5332 },
    { name: "Living Care Pharmacy - Leeds", address: "20-22 Ludgate Hill, Leeds LS2 7HZ", contact: "0113 243 0370", lat: 53.7981, lng: -1.5432 },

    { name: "Bristol City Pharmacy", address: "76 Stokes Croft, Bristol BS1 3QY", contact: "0117 924 9345", lat: 51.4654, lng: -2.5901 },
    { name: "Bedminster Pharmacy - Bristol", address: "50-52 Cannons Way, Bristol BS1 5LH", contact: "0117 929 7977", lat: 51.4485, lng: -2.6054 },

    // Scotland
    { name: "Boots - Edinburgh Princes St", address: "101-103 Princes St, Edinburgh EH2 3AA", contact: "0131 225 8331", lat: 55.9517, lng: -3.2034 },
    { name: "Omnicare Pharmacy - Edinburgh", address: "115/117 Leith Walk, Edinburgh EH6 8NP", contact: "0131 554 1269", lat: 55.9669, lng: -3.1764 },

    { name: "Boots - Glasgow Buchanan", address: "200 Buchanan St, Glasgow G1 2GF", contact: "0141 332 0202", lat: 55.8642, lng: -4.2518 },
    { name: "Apple Pharmacy - Glasgow", address: "296 Duke St, Glasgow G31 1RZ", contact: "0141 554 1857", lat: 55.8576, lng: -4.2255 },

    // Wales
    { name: "Boots - Cardiff Queen St", address: "36-38 Queen St, Cardiff CF10 2RG", contact: "029 2022 9923", lat: 51.4813, lng: -3.1760 },
    { name: "Well Pharmacy - Cardiff", address: "198 Cowbridge Rd E, Cardiff CF5 1GX", contact: "029 2022 5664", lat: 51.4816, lng: -3.2081 },

    { name: "Boots - Swansea", address: "13-14 The Quadrant, Swansea SA1 3QW", contact: "01792 654 605", lat: 51.6190, lng: -3.9431 },

    // Northern Ireland
    { name: "Boots - Belfast Donegall", address: "35-47 Donegall Pl, Belfast BT1 5AD", contact: "028 9024 2332", lat: 54.5990, lng: -5.9301 },
    { name: "Medicare Pharmacy - Belfast", address: "Forestside Shopping Centre, Belfast BT8 6FX", contact: "028 9049 1999", lat: 54.5668, lng: -5.9184 },
    { name: "Gordons Chemists - Belfast", address: "15-17 Corn Market, Belfast BT1 4DA", contact: "028 9032 6960", lat: 54.5996, lng: -5.9288 }
];

const PRODUCTS_CATALOG = [
    // Pain Relief
    { name: "Paracetamol 500mg", category: "Pain Relief", price: 0.99, dosage: "Tablets x 16", stock: 150 },
    { name: "Ibuprofen 400mg", category: "Pain Relief", price: 1.49, dosage: "Tablets x 16", stock: 120 },
    { name: "Aspirin 300mg", category: "Pain Relief", price: 1.25, dosage: "Tablets x 32", stock: 100 },
    { name: "Co-Codamol", category: "Pain Relief", price: 3.99, dosage: "Effervescent x 32", stock: 60 },
    { name: "Voltarol Gel", category: "Pain Relief", price: 9.50, dosage: "50g Tube", stock: 40 },

    // Cold & Flu
    { name: "Lemsip Max Strength", category: "Cold & Flu", price: 4.50, dosage: "Sachets x 10", stock: 80 },
    { name: "Sudafed Decongestant", category: "Cold & Flu", price: 5.25, dosage: "Tablets x 12", stock: 90 },
    { name: "Benylin Chesty Cough", category: "Cold & Flu", price: 6.99, dosage: "150ml Syrup", stock: 50 },
    { name: "Strepsils Honey & Lemon", category: "Cold & Flu", price: 3.50, dosage: "Lozenges x 24", stock: 150 },

    // Allergy
    { name: "Piriton", category: "Allergy", price: 4.99, dosage: "Tablets x 30", stock: 100 },
    { name: "Beconase Hayfever Spray", category: "Allergy", price: 7.50, dosage: "Nasal Spray", stock: 60 },
    { name: "Loratadine 10mg", category: "Allergy", price: 3.50, dosage: "Tablets x 14", stock: 130 },

    // Wellness & Vitamins
    { name: "Multivitamin Complex", category: "Wellness", price: 12.99, dosage: "Tablets x 60", stock: 70 },
    { name: "Vitamin C 1000mg", category: "Wellness", price: 5.99, dosage: "Tablets x 20", stock: 100 },
    { name: "Omega 3 Fish Oil", category: "Wellness", price: 14.50, dosage: "Capsules x 90", stock: 50 },
    { name: "Probiotic Supplements", category: "Wellness", price: 18.99, dosage: "Capsules x 30", stock: 30 },

    // Prescription (Mock)
    { name: "Amoxicillin 500mg", category: "Prescription", price: 8.50, dosage: "Capsules x 21", stock: 50 },
    { name: "Simvastatin 40mg", category: "Prescription", price: 4.80, dosage: "Tablets x 28", stock: 60 },
    { name: "Omeprazole 20mg", category: "Prescription", price: 5.40, dosage: "Tablets x 28", stock: 90 },
    { name: "Metformin 500mg", category: "Prescription", price: 3.20, dosage: "Tablets x 84", stock: 80 },

    // First Aid
    { name: "Plasters Assorted", category: "First Aid", price: 2.50, dosage: "Pack of 40", stock: 200 },
    { name: "Antiseptic Cream", category: "First Aid", price: 3.99, dosage: "30g Tube", stock: 100 },
    { name: "Bandage Roll", category: "First Aid", price: 1.50, dosage: "5cm x 4m", stock: 150 }
];

export const seedDatabase = async () => {
    try {
        let count = 0;
        let phCount = 0;

        for (const ph of UK_PHARMACIES) {
            // Add Pharmacy
            const phRef = await addDoc(collection(db, "pharmacies"), ph);
            phCount++;

            // Randomly select 10-15 products for this pharmacy to create variety
            const shuffled = [...PRODUCTS_CATALOG].sort(() => 0.5 - Math.random());
            const selectedProducts = shuffled.slice(0, Math.floor(Math.random() * 6) + 10); // 10 to 15 items per pharmacy

            for (const prod of selectedProducts) {
                // Add diverse pricing: Random variance between -10% and +10%
                const variance = 1 + (Math.random() * 0.2 - 0.1);
                const adjustedPrice = Number((prod.price * variance).toFixed(2));

                await addDoc(collection(db, "products"), {
                    ...prod,
                    price: adjustedPrice, // Override base price
                    pharmacyId: phRef.id,
                    expiryDate: "2026-12-31", // generic simple future date
                    quantity: prod.stock
                });
                count++;
            }
        }
        return { success: true, message: `Database Expanded: Added ${phCount} pharmacies and ${count} products.` };
    } catch (error) {
        console.error("Seeding Error:", error);
        throw new Error("Error seeding database: " + error.message);
    }
};
