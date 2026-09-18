/**
 * Copies semantically matched product and category images from the
 * read-only Ecommerce-Product-Library into this project's public folder.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const LIBRARY = path.join(
  process.env.HOME || "",
  "Documents/Ecommerce-Product-Library"
);
const PUBLIC = path.join(ROOT, "public");

const products = [
  ["linen-duvet-set", "images/home-living/linen-bedding-set-001.jpg"],
  ["heathered-knit-throw", "images/home-living/knit-throw-blanket-001.jpg"],
  ["stonewashed-linen-cushion", "images/home-living/linen-cushion-cover-001.jpg", "images/home-living/linen-cushion-cover-002.jpg"],
  ["woven-area-rug", "images/home-living/patterned-woven-rug-001.jpg"],
  ["round-wall-mirror", "images/home-living/round-wall-mirror-001.jpg"],
  ["quiet-wall-clock", "images/home-living/minimal-wall-clock-001.jpg"],
  ["harbor-steel-kettle", "images/kitchen-dining/tea-kettle-001.jpg"],
  ["stonegrain-burr-mill", "images/kitchen-dining/coffee-grinder-001.jpg"],
  ["stoneware-dinner-plates", "images/kitchen-dining/stoneware-dinner-plate-001.jpg", "images/kitchen-dining/stoneware-dinner-plate-002.jpg"],
  ["end-grain-cutting-board", "images/kitchen-dining/wooden-cutting-board-001.jpg", "images/kitchen-dining/wooden-cutting-board-002.jpg"],
  ["everyday-ceramic-mugs", "images/kitchen-dining/ceramic-mug-001.jpg", "images/kitchen-dining/ceramic-mug-002.jpg"],
  ["cast-iron-skillet", "images/kitchen-dining/cast-iron-skillet-001.jpg"],
  ["hardcover-daily-notebook", "images/office-desk/hardcover-notebook-001.jpg", "images/office-desk/hardcover-notebook-002.jpg"],
  ["linen-week-planner", "images/office-desk/weekly-planner-001.jpg"],
  ["brass-fountain-pen", "images/office-desk/fountain-pen-001.jpg"],
  ["angled-laptop-stand", "images/office-desk/laptop-stand-001.jpg"],
  ["woven-storage-baskets", "images/home-living/woven-storage-basket-001.jpg", "images/home-living/woven-storage-basket-002.jpg"],
  ["entryway-coat-hooks", "images/home-living/coat-hooks-001.jpg"],
  ["lidded-storage-box", "images/home-living/storage-box-001.jpg"],
  ["patio-fire-bowl", "images/outdoor/fire-pit-001.jpg"],
  ["canvas-hammock", "images/outdoor/camping-hammock-001.jpg", "images/outdoor/camping-hammock-002.jpg"],
  ["park-picnic-blanket", "images/outdoor/picnic-blanket-001.jpg", "images/outdoor/picnic-blanket-002.jpg"],
  ["enamel-watering-can", "images/outdoor/watering-can-001.jpg"],
  ["ceramic-planter", "images/home-living/ceramic-plant-pot-001.jpg", "images/home-living/ceramic-plant-pot-002.jpg"],
  ["canvas-weekender", "images/travel-bags/weekender-duffel-bag-001.jpg"],
  ["carry-on-suitcase", "images/travel-bags/vintage-travel-suitcase-001.jpg", "images/travel-bags/vintage-travel-suitcase-002.jpg"],
  ["everyday-daypack", "images/travel-bags/minimalist-daypack-001.jpg", "images/travel-bags/canvas-daypack-001.jpg"],
  ["leather-crossbody", "images/travel-bags/crossbody-bag-001.jpg", "images/travel-bags/crossbody-bag-002.jpg"],
  ["leather-luggage-tag", "images/travel-bags/luggage-tag-001.jpg"],
  ["shoreline-practice-mat", "images/fitness-wellness/yoga-mat-001.jpg", "images/fitness-wellness/yoga-mat-002.jpg"],
  ["recovery-foam-roller", "images/fitness-wellness/foam-roller-001.jpg"],
  ["insulated-sport-bottle", "images/fitness-wellness/aluminium-sports-bottle-001.jpg"],
  ["cork-yoga-block", "images/fitness-wellness/yoga-block-001.jpg"],
  ["cotton-overshirt", "images/apparel/casual-overshirt-001.jpg"],
  ["everyday-crew-tee", "images/apparel/cotton-tshirt-001.jpg", "images/apparel/cotton-tshirt-002.jpg"],
  ["merino-crew-sweater", "images/apparel/knit-sweater-001.jpg", "images/apparel/knit-sweater-002.jpg"],
  ["packable-rain-shell", "images/apparel/rain-jacket-001.jpg"],
  ["compact-leather-cardfold", "images/accessories/leather-wallet-001.jpg", "images/accessories/leather-wallet-002.jpg"],
  ["analog-wristwatch", "images/accessories/wristwatch-001.jpg", "images/accessories/wristwatch-002.jpg"],
  ["everyday-sunglasses", "images/accessories/sunglasses-001.jpg", "images/accessories/sunglasses-002.jpg"],
  ["wool-wrap-scarf", "images/accessories/wool-scarf-001.jpg"],
  ["compact-umbrella", "images/accessories/umbrella-001.jpg"],
  ["riverton-bath-towel", "images/gifts-lifestyle/bath-towel-set-001.jpg"],
  ["travel-grooming-kit", "images/gifts-lifestyle/grooming-kit-001.jpg"],
  ["botanical-soap-trio", "images/gifts-lifestyle/soap-bar-set-001.jpg"],
  ["northline-task-lamp", "images/electronics/clip-desk-light-001.jpg"],
  ["ceramic-table-lamp", "images/home-living/ceramic-table-lamp-001.jpg", "images/home-living/ceramic-table-lamp-002.jpg"],
  ["arc-floor-lamp", "images/home-living/arc-floor-lamp-001.jpg"],
  ["linen-gift-box", "images/gifts-lifestyle/gift-box-001.jpg", "images/gifts-lifestyle/gift-box-002.jpg"],
  ["soy-pillar-candle", "images/gifts-lifestyle/scented-candle-001.jpg", "images/gifts-lifestyle/scented-candle-002.jpg"],
  ["walnut-chess-set", "images/gifts-lifestyle/chess-set-001.jpg"],
  ["compact-room-speaker", "images/electronics/bluetooth-speaker-001.jpg", "images/electronics/bluetooth-speaker-002.jpg"],
];

const categories = [
  ["home.jpg", "images/home-living/linen-bedding-set-001.jpg"],
  ["kitchen-dining.jpg", "images/kitchen-dining/stoneware-dinner-plate-001.jpg"],
  ["workspace.jpg", "images/office-desk/hardcover-notebook-001.jpg"],
  ["organization.jpg", "images/home-living/woven-storage-basket-001.jpg"],
  ["outdoor-living.jpg", "images/outdoor/fire-pit-001.jpg"],
  ["travel.jpg", "images/travel-bags/weekender-duffel-bag-001.jpg"],
  ["fitness-wellness.jpg", "images/fitness-wellness/yoga-mat-001.jpg"],
  ["apparel.jpg", "images/apparel/casual-overshirt-001.jpg"],
  ["accessories.jpg", "images/accessories/leather-wallet-001.jpg"],
  ["personal-essentials.jpg", "images/gifts-lifestyle/bath-towel-set-001.jpg"],
  ["lighting.jpg", "images/home-living/ceramic-table-lamp-001.jpg"],
  ["gifts.jpg", "images/gifts-lifestyle/gift-box-001.jpg"],
];

function copyFile(srcRel, destAbs) {
  const src = path.join(LIBRARY, srcRel);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing library file: ${src}`);
  }
  fs.mkdirSync(path.dirname(destAbs), { recursive: true });
  fs.copyFileSync(src, destAbs);
  const stats = fs.statSync(destAbs);
  if (stats.size < 1000) {
    throw new Error(`Copied file looks empty: ${destAbs} (${stats.size} bytes)`);
  }
}

let copied = 0;
for (const [slug, primary, secondary] of products) {
  copyFile(primary, path.join(PUBLIC, "products", `${slug}-1.jpg`));
  copied++;
  if (secondary) {
    copyFile(secondary, path.join(PUBLIC, "products", `${slug}-2.jpg`));
    copied++;
  }
}

for (const [name, src] of categories) {
  copyFile(src, path.join(PUBLIC, "categories", name));
  copied++;
}

console.log(`Copied ${copied} image files from the product library.`);
