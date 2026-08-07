import seedCategory from "./seeds/category.seed.js";
import seedUser from "./seeds/user.seed.js";

async function main() {
  await seedCategory();
  await seedUser();
}

main()
  .then(() => {
    console.log("🌱 Semua seeder berhasil dijalankan");
  })
  .catch(console.error)
  .finally(() => process.exit());