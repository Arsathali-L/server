require("dotenv").config();
const { faker } = require("@faker-js/faker");
const MongoClient = require("mongodb").MongoClient;
const _ = require("lodash");

async function main() {
  const uri = process.env.MONGO_URI;
  const client = new MongoClient(uri);

  try {
    await client.connect();

    const db = client.db("food-ordering");
    const productsCollection = db.collection("products");
    const categoriesCollection = db.collection("categories");

    let categories = ["breakfast", "lunch", "dinner", "drinks"].map((category) => ({
      name: category,
    }));
    await categoriesCollection.insertMany(categories);

    let imageUrls = [
      "https://res.cloudinary.com/dlv0lekro/image/upload/v1657056151/food-ordering-app/1_mfgcb5.png",
      "https://res.cloudinary.com/dlv0lekro/image/upload/v1657056151/food-ordering-app/2_afbbos.png",
      "https://res.cloudinary.com/dlv0lekro/image/upload/v1657056151/food-ordering-app/3_iawvqb.png",
    ];

    let products = [];

    for (let i = 0; i < 10; i++) {
      products.push({
        name: faker.commerce.productName(),
        adjective: faker.commerce.productAdjective(),
        description: faker.commerce.productDescription(),
        price: Number(faker.commerce.price()),
        category: _.sample(categories).name, // FIXED: use string category
        imageUrl: _.sample(imageUrls),
      });
    }

    await productsCollection.insertMany(products);
    console.log("Seed completed!");
  } catch (e) {
    console.error(e);
  } finally {
    await client.close();
  }
}

main();
