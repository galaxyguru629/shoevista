import Products from "../models/productModel.js";

export const seedProducts = async () => {
    try {
        const existingProducts = await Products.find();

        if (existingProducts.length > 0) {
            console.log("Products already exist in database.");
            return;
        }

        const sampleProducts = [
            {
                img: "/uploads/adidas.jpg",
                brand: "Adidas",
                title: "adidas",
                rating: 4.5,
                reviews: 1200,
                sellPrice: 150,
                mrp: 200,
                discount: 25,
                category: "men"
            },
            {
                img: "/uploads/nike.jpg",
                brand: "Nike",
                title: "nike",
                rating: 4.5,
                reviews: 1200,
                sellPrice: 150,
                mrp: 200,
                discount: 25,
                category: "men"
            },
            {
                img: "/uploads/skechers.jpg",
                brand: "Skechers",
                title: "skechers",
                rating: 4.5,
                reviews: 1200,
                sellPrice: 150,
                mrp: 200,
                discount: 25,
                category: "men"
            },
            {
                img: "/uploads/puma.jpg",
                brand: "Puma",
                title: "puma",
                rating: 4.5,
                reviews: 1200,
                sellPrice: 150,
                mrp: 200,
                discount: 25,
                category: "men"
            }
        ];

        await Products.insertMany(sampleProducts);

        console.log("Products seeded successfully");

    } catch (error) {
        console.error(`Error while seeding products: ${error.message}`);
    }
};