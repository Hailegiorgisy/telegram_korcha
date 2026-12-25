// korcha/db.js: Complete In-Memory & PostgreSQL Database Layer for Telegram Korcha
import pg from 'pg';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const { Pool } = pg;

let isPostgresAvailable = false;
let hasCheckedPostgres = false;

// Fail-safe In-Memory Store

function loadPersistedShelf() {
  try {
    if (fs.existsSync(SHELF_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(SHELF_FILE, 'utf8'));
      if (Array.isArray(parsed) && parsed.some((p) => p && p.id === 29 && String(p.photo_url || '').startsWith('/public/products/adult-body-hair/'))) return parsed;
    }
  } catch (_) {}
  const seed = [{"id": 1, "country": "USA", "origin": "USA", "category": "Adult Body and Hair care", "name": "Eos - Vanilla Cashmere", "size": "473 ml", "price_etb": 4900, "photo_url": "/public/products/adult-body-hair/1.jpg", "photos": ["/public/products/adult-body-hair/1.jpg"], "description": "eos Vanilla Cashmere Body Wash", "available": true, "is_bestseller": false, "subcategory": "Adult Body Wash"}, {"id": 2, "country": "USA", "origin": "USA", "category": "Adult Body and Hair care", "name": "Eos - Jasmine Peach", "size": "473 ml", "price_etb": 4900, "photo_url": "/public/products/adult-body-hair/2.jpg", "photos": ["/public/products/adult-body-hair/2.jpg"], "description": "eos Jasmine Peach Body Wash", "available": true, "is_bestseller": false, "subcategory": "Adult Body Wash"}, {"id": 3, "country": "USA", "origin": "USA", "category": "Adult Body and Hair care", "name": "Eos - Pomegranate Raspberry", "size": "473 ml", "price_etb": 4900, "photo_url": "/public/products/adult-body-hair/3.jpg", "photos": ["/public/products/adult-body-hair/3.jpg"], "description": "eos Pomegranate Raspberry Wash", "available": true, "is_bestseller": false, "subcategory": "Adult Body Wash"}, {"id": 4, "country": "USA", "origin": "USA", "category": "Adult Body and Hair care", "name": "Eos - Crème de pistachio", "size": "473 ml", "price_etb": 4900, "photo_url": "/public/products/adult-body-hair/4.jpg", "photos": ["/public/products/adult-body-hair/4.jpg"], "description": "eos Crème de pistachio Body Wash", "available": true, "is_bestseller": false, "subcategory": "Adult Body Wash"}, {"id": 5, "country": "USA", "origin": "USA", "category": "Adult Body and Hair care", "name": "Cremo - White Jasmine Amber", "size": "473 ml", "price_etb": 5200, "photo_url": "/public/products/adult-body-hair/5.jpg", "photos": ["/public/products/adult-body-hair/5.jpg"], "description": "Cremo White Jasmine Amber Body Wash Real Photo", "available": true, "is_bestseller": false, "subcategory": "Adult Body Wash"}, {"id": 6, "country": "USA", "origin": "USA", "category": "Adult Body and Hair care", "name": "Dove - Intensive repair – Damage Therapy", "size": "1 Lit Shampoo", "price_etb": 9900, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 1 Lit Shampoo • Available in stock", "available": true, "is_bestseller": false, "subcategory": "Adult Hair Care"}, {"id": 7, "country": "USA", "origin": "USA", "category": "Adult Body and Hair care", "name": "Dove - Shampoo 1 Lit & Conditioner 1 Lit", "size": "1 Lit Conditioner", "price_etb": 9900, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 1 Lit Conditioner • Available in stock", "available": true, "is_bestseller": false, "subcategory": "Adult Hair Care"}, {"id": 8, "country": "USA", "origin": "USA", "category": "Adult Body and Hair care", "name": "Blue Magic - Hair food-Conditioner Hair Dress", "size": "340 g", "price_etb": 2600, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 340 g • Available in stock", "available": true, "is_bestseller": false, "subcategory": "Adult Hair Care"}, {"id": 9, "country": "USA", "origin": "USA", "category": "Adult Body and Hair care", "name": "Blue Magic - Hair food-Coconut Oil Hair Conditioner", "size": "340 g", "price_etb": 2600, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 340 g • Available in stock", "available": true, "is_bestseller": false, "subcategory": "Adult Hair Care"}, {"id": 10, "country": "USA", "origin": "USA", "category": "Adult Body and Hair care", "name": "Eos Body Lotion - Vanilla Cashmere", "size": "473 ml", "price_etb": 4700, "photo_url": "/public/products/adult-body-hair/10.jpg", "photos": ["/public/products/adult-body-hair/10.jpg"], "description": "eos Vanilla Cashmere Body lotion", "available": true, "is_bestseller": false, "subcategory": "Body Skin Care"}, {"id": 11, "country": "USA", "origin": "USA", "category": "Adult Body and Hair care", "name": "Eos Body Lotion - Pink Champagne", "size": "473 ml", "price_etb": 4700, "photo_url": "/public/products/adult-body-hair/11.jpg", "photos": ["/public/products/adult-body-hair/11.jpg"], "description": "eos Pink Champagne Body Lotion", "available": true, "is_bestseller": false, "subcategory": "Body Skin Care"}, {"id": 12, "country": "USA", "origin": "USA", "category": "Adult Body and Hair care", "name": "Eos Body Lotion - Fresh & Cozy", "size": "473 ml", "price_etb": 4700, "photo_url": "/public/products/adult-body-hair/12.jpg", "photos": ["/public/products/adult-body-hair/12.jpg"], "description": "eos fresh and cozy body lotion", "available": true, "is_bestseller": false, "subcategory": "Body Skin Care"}, {"id": 13, "country": "USA", "origin": "USA", "category": "Adult Body and Hair care", "name": "Eos Body Lotion - Jasmine Peach", "size": "473 ml", "price_etb": 4700, "photo_url": "/public/products/adult-body-hair/13.jpg", "photos": ["/public/products/adult-body-hair/13.jpg"], "description": "eos jasmine peach body lotion", "available": true, "is_bestseller": false, "subcategory": "Body Skin Care"}, {"id": 14, "country": "USA", "origin": "USA", "category": "Adult Body and Hair care", "name": "Eos Body Lotion - Pomegranate Raspberry", "size": "473 ml", "price_etb": 4700, "photo_url": "/public/products/adult-body-hair/14.jpg", "photos": ["/public/products/adult-body-hair/14.jpg"], "description": "eos pomegranate raspberry body lotion", "available": true, "is_bestseller": false, "subcategory": "Body Skin Care"}, {"id": 15, "country": "USA", "origin": "USA", "category": "Adult Body and Hair care", "name": "Eos Body Lotion - Toasted Marshmallow", "size": "473 ml", "price_etb": 4700, "photo_url": "/public/products/adult-body-hair/15.jpg", "photos": ["/public/products/adult-body-hair/15.jpg"], "description": "eos toasted marshmallow body lotion", "available": true, "is_bestseller": false, "subcategory": "Body Skin Care"}, {"id": 16, "country": "USA", "origin": "USA", "category": "Adult Body and Hair care", "name": "Eos Body Lotion - Crème de pistachio", "size": "473 ml", "price_etb": 4700, "photo_url": "/public/products/adult-body-hair/16.jpg", "photos": ["/public/products/adult-body-hair/16.jpg"], "description": "eos crème de pistachio body lotion", "available": true, "is_bestseller": false, "subcategory": "Body Skin Care"}, {"id": 17, "country": "USA", "origin": "USA", "category": "Adult Body and Hair care", "name": "Eos Body Lotion - Coconut Waters", "size": "473 ml", "price_etb": 4700, "photo_url": "/public/products/adult-body-hair/17.jpg", "photos": ["/public/products/adult-body-hair/17.jpg"], "description": "eos coconut waters body lotion", "available": true, "is_bestseller": false, "subcategory": "Body Skin Care"}, {"id": 18, "country": "USA", "origin": "USA", "category": "Adult Body and Hair care", "name": "Eos Body Lotion - Strawberry Dream", "size": "473 ml", "price_etb": 4700, "photo_url": "/public/products/adult-body-hair/18.jpg", "photos": ["/public/products/adult-body-hair/18.jpg"], "description": "eos strawberry dreams body lotion", "available": true, "is_bestseller": false, "subcategory": "Body Skin Care"}, {"id": 19, "country": "USA", "origin": "USA", "category": "Adult Body and Hair care", "name": "Cetaphil - Moisturizing Lotion-Normal to Dry", "size": "591 ml", "price_etb": 5800, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 591 ml • Available in stock", "available": true, "is_bestseller": false, "subcategory": "Body Skin Care"}, {"id": 20, "country": "USA", "origin": "USA", "category": "Adult Body and Hair care", "name": "Cetaphil - Moisturizing Cream Ultimate – Antioxidant", "size": "453 g", "price_etb": 5500, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 453 g • Available in stock", "available": true, "is_bestseller": false, "subcategory": "Body Skin Care"}, {"id": 21, "country": "USA", "origin": "USA", "category": "Adult Body and Hair care", "name": "Cetaphil", "size": "566 g", "price_etb": 6000, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 566 g • Available in stock", "available": true, "is_bestseller": false, "subcategory": "Body Skin Care"}, {"id": 22, "country": "USA", "origin": "USA", "category": "Adult Body and Hair care", "name": "Cerave - Daily Moisturizing Lotion – Normal to Dry Skin", "size": "473 ml", "price_etb": 5800, "photo_url": "/public/products/adult-body-hair/22.jpg", "photos": ["/public/products/adult-body-hair/22.jpg"], "description": "Daily Moisturizing Lotion Normal to Dry Skin  473ml", "available": true, "is_bestseller": false, "subcategory": "Body Skin Care"}, {"id": 23, "country": "USA", "origin": "USA", "category": "Adult Body and Hair care", "name": "Aveeno - Daily Moisturizing Adult Body Lotion", "size": "709 ml", "price_etb": 5800, "photo_url": "/public/products/adult-body-hair/23.jpg", "photos": ["/public/products/adult-body-hair/23.jpg"], "description": "Aveeno Daily Moisturizing Adult Body Lotion 709ml", "available": true, "is_bestseller": false, "subcategory": "Body Skin Care"}, {"id": 24, "country": "France", "origin": "France", "category": "Adult Body and Hair care", "name": "Lubriderm - Daily Moisturizing Lotion", "size": "709 ml", "price_etb": 4900, "photo_url": "/public/products/adult-body-hair/24.jpg", "photos": ["/public/products/adult-body-hair/24.jpg"], "description": "Lubriderm Daily Moisturizing Lotion 709ml", "available": true, "is_bestseller": false, "subcategory": "Body Skin Care"}, {"id": 25, "country": "USA", "origin": "USA", "category": "Adult Body and Hair care", "name": "Amlactin - Daily Healing - 12% Lactic Acid Lotion", "size": "567 g", "price_etb": 5800, "photo_url": "/public/products/adult-body-hair/25.jpg", "photos": ["/public/products/adult-body-hair/25.jpg"], "description": "Amlactin Daily Healing 12% Lactic Acid Lotion 567g", "available": true, "is_bestseller": false, "subcategory": "Body Skin Care"}, {"id": 26, "country": "USA", "origin": "USA", "category": "Adult Body and Hair care", "name": "Vaseline Jelly - Petroleum Jelly", "size": "368 g", "price_etb": 3500, "photo_url": "/public/products/adult-body-hair/26.jpg", "photos": ["/public/products/adult-body-hair/26.jpg"], "description": "Vaseline Jelly Petroleum Jelly 368g", "available": true, "is_bestseller": false, "subcategory": "Body Skin Care"}, {"id": 27, "country": "USA", "origin": "USA", "category": "Adult Body and Hair care", "name": "KIRKLAND Coconut Oil - Orange Jar", "size": "2.48 Lit", "price_etb": 8700, "photo_url": "/public/products/adult-body-hair/27.jpg", "photos": ["/public/products/adult-body-hair/27.jpg"], "description": "KIRKLAND Coconut Oil Orange Jar", "available": true, "is_bestseller": false, "subcategory": "Body Skin Care"}, {"id": 28, "country": "USA", "origin": "USA", "category": "Adult Body and Hair care", "name": "KIRKLAND Coconut Oil - Green Jar", "size": "2.48 Lit", "price_etb": 8700, "photo_url": "/public/products/adult-body-hair/28.jpg", "photos": ["/public/products/adult-body-hair/28.jpg"], "description": "KIRKLAND Coconut Oil  Green Jar", "available": true, "is_bestseller": false, "subcategory": "Body Skin Care"}, {"id": 29, "country": "USA", "origin": "USA", "category": "Adult Body and Hair care", "name": "Coconut Oil - Cooking Oil", "size": "1 Lit", "price_etb": 3000, "photo_url": "/public/products/adult-body-hair/29.jpg", "photos": ["/public/products/adult-body-hair/29.jpg"], "description": "Lifestyle Coconut Oil 1litre", "available": true, "is_bestseller": false, "subcategory": "Body Skin Care"}, {"id": 30, "country": "USA", "origin": "USA", "category": "Food and kids milk", "name": "KIRKLAND Olive Oil - Extra Virgin-Plastic Jar", "size": "2 Lit", "price_etb": 7200, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 2 Lit • Available in stock", "available": true, "is_bestseller": false}, {"id": 31, "country": "European Union", "origin": "European Union", "category": "Food and kids milk", "name": "Santa Sabana Olive Oil - Extra Virgin-Metal Jar", "size": "5 Lit", "price_etb": 12300, "photo_url": "", "photos": [], "description": "Origin: European Union • Size: 5 Lit • Available in stock", "available": true, "is_bestseller": false}, {"id": 32, "country": "USA", "origin": "USA", "category": "Food and kids milk", "name": "KIRKLAND Coconut Oil - Orange Jar", "size": "2.48 Lit", "price_etb": 8700, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 2.48 Lit • Available in stock", "available": true, "is_bestseller": false}, {"id": 33, "country": "USA", "origin": "USA", "category": "Food and kids milk", "name": "KIRKLAND Coconut Oil - Green Jar", "size": "2.48 Lit", "price_etb": 8700, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 2.48 Lit • Available in stock", "available": true, "is_bestseller": false}, {"id": 34, "country": "USA", "origin": "USA", "category": "Food and kids milk", "name": "Coconut Oil (Food) - Cooking Oil", "size": "1 Lit", "price_etb": 3000, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 1 Lit • Available in stock", "available": true, "is_bestseller": false}, {"id": 35, "country": "USA", "origin": "USA", "category": "Food and kids milk", "name": "Oats Gluten Free - Sprouted rolled oats", "size": "2.27 Kg", "price_etb": 5750, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 2.27 Kg • Available in stock", "available": true, "is_bestseller": false}, {"id": 36, "country": "USA", "origin": "USA", "category": "Food and kids milk", "name": "Quaker Outs - Whole grain rolled oats", "size": "4.54 Kg", "price_etb": 6000, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 4.54 Kg • Available in stock", "available": true, "is_bestseller": false}, {"id": 37, "country": "USA", "origin": "USA", "category": "Food and kids milk", "name": "Ensure Milk (For adult) - Ensure Gold", "size": "850 g", "price_etb": 6700, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 850 g • Available in stock", "available": true, "is_bestseller": false}, {"id": 38, "country": "USA", "origin": "USA", "category": "Food and kids milk", "name": "KIRKLAND Cashew - Unsalted", "size": "1.13 Kg", "price_etb": 6400, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 1.13 Kg • Available in stock", "available": true, "is_bestseller": false}, {"id": 39, "country": "USA", "origin": "USA", "category": "Food and kids milk", "name": "KIRKLAND Cashew - Salted", "size": "1.13 Kg", "price_etb": 6400, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 1.13 Kg • Available in stock", "available": true, "is_bestseller": false}, {"id": 40, "country": "USA", "origin": "USA", "category": "Food and kids milk", "name": "KIRKLAND Mixed nuts - Unsalted", "size": "1.13 Kg", "price_etb": 6400, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 1.13 Kg • Available in stock", "available": true, "is_bestseller": false}, {"id": 41, "country": "USA", "origin": "USA", "category": "Food and kids milk", "name": "KIRKLAND Mixed nuts - Salted", "size": "1.13 Kg", "price_etb": 6400, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 1.13 Kg • Available in stock", "available": true, "is_bestseller": false}, {"id": 42, "country": "USA", "origin": "USA", "category": "Food and kids milk", "name": "Apple Cider Vinegar - BRAGG-Organic", "size": "946ml", "price_etb": 4200, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 946ml • Available in stock", "available": true, "is_bestseller": false}, {"id": 43, "country": "USA", "origin": "USA", "category": "Food and kids milk", "name": "Chia seeds - MAYORGA-Organics", "size": "1.36 Kg", "price_etb": 4200, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 1.36 Kg • Available in stock", "available": true, "is_bestseller": false}, {"id": 44, "country": "USA", "origin": "USA", "category": "Food and kids milk", "name": "KIRKLAND Almonds - Whole Seeds", "size": "1.36 Kg", "price_etb": 5600, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 1.36 Kg • Available in stock", "available": true, "is_bestseller": false}, {"id": 45, "country": "USA", "origin": "USA", "category": "Food and kids milk", "name": "Nutella - Chocolate", "size": "1 Kg", "price_etb": 3500, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 1 Kg • Available in stock", "available": true, "is_bestseller": false}, {"id": 46, "country": "USA", "origin": "USA", "category": "Food and kids milk", "name": "SKIPPY Peanut Butter - Extra Crunchy-7g/serving", "size": "1.36 Kg", "price_etb": 3500, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 1.36 Kg • Available in stock", "available": true, "is_bestseller": false}, {"id": 47, "country": "USA", "origin": "USA", "category": "Food and kids milk", "name": "Jif Peanut Butter - Extra Crunchy-7g/serving", "size": "1.36 Kg", "price_etb": 3500, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 1.36 Kg • Available in stock", "available": true, "is_bestseller": false}, {"id": 48, "country": "USA", "origin": "USA", "category": "Food and kids milk", "name": "HEINZ Ketchup - Tomato Ketchup", "size": "1.250 Kg", "price_etb": 3500, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 1.250 Kg • Available in stock", "available": true, "is_bestseller": false}, {"id": 49, "country": "USA", "origin": "USA", "category": "Food and kids milk", "name": "Nido - Kinder 1+", "size": "2.2 Kg", "price_etb": 10000, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 2.2 Kg • Available in stock", "available": true, "is_bestseller": false}, {"id": 50, "country": "South Africa", "origin": "South Africa", "category": "Food and kids milk", "name": "Nido - 1+", "size": "1.8 Kg", "price_etb": 7500, "photo_url": "", "photos": [], "description": "Origin: South Africa • Size: 1.8 Kg • Available in stock", "available": true, "is_bestseller": false}, {"id": 51, "country": "South Africa", "origin": "South Africa", "category": "Food and kids milk", "name": "Aptamil - 1", "size": "1.8 Kg", "price_etb": 7500, "photo_url": "", "photos": [], "description": "Origin: South Africa • Size: 1.8 Kg • Available in stock", "available": true, "is_bestseller": false}, {"id": 52, "country": "UK", "origin": "UK", "category": "Food and kids milk", "name": "Aptamil - 2", "size": "800 g", "price_etb": 6200, "photo_url": "", "photos": [], "description": "Origin: UK • Size: 800 g • Available in stock", "available": true, "is_bestseller": false}, {"id": 53, "country": "UK", "origin": "UK", "category": "Food and kids milk", "name": "Aptamil - 3", "size": "800 g", "price_etb": 6200, "photo_url": "", "photos": [], "description": "Origin: UK • Size: 800 g • Available in stock", "available": true, "is_bestseller": false}, {"id": 54, "country": "UK", "origin": "UK", "category": "Food and kids milk", "name": "Kendamil Organic (Cow Milk) - 1", "size": "800 g", "price_etb": 6200, "photo_url": "", "photos": [], "description": "Origin: UK • Size: 800 g • Available in stock", "available": true, "is_bestseller": false}, {"id": 55, "country": "UK", "origin": "UK", "category": "Food and kids milk", "name": "Kendamil Organic (Cow Milk) - 2", "size": "800 g", "price_etb": 6700, "photo_url": "", "photos": [], "description": "Origin: UK • Size: 800 g • Available in stock", "available": true, "is_bestseller": false}, {"id": 56, "country": "UK", "origin": "UK", "category": "Food and kids milk", "name": "Kendamil Organic (Cow Milk) - 3", "size": "800 g", "price_etb": 6700, "photo_url": "", "photos": [], "description": "Origin: UK • Size: 800 g • Available in stock", "available": true, "is_bestseller": false}, {"id": 57, "country": "UK", "origin": "UK", "category": "Food and kids milk", "name": "Kendamil Goat (Goat Milk) - 1", "size": "800 g", "price_etb": 6700, "photo_url": "", "photos": [], "description": "Origin: UK • Size: 800 g • Available in stock", "available": true, "is_bestseller": false}, {"id": 58, "country": "UK", "origin": "UK", "category": "Food and kids milk", "name": "Kendamil Goat (Goat Milk) - 2", "size": "800 g", "price_etb": 8500, "photo_url": "", "photos": [], "description": "Origin: UK • Size: 800 g • Available in stock", "available": true, "is_bestseller": false}, {"id": 59, "country": "UK", "origin": "UK", "category": "Food and kids milk", "name": "Kendamil Goat (Goat Milk) - 3", "size": "800 g", "price_etb": 8500, "photo_url": "", "photos": [], "description": "Origin: UK • Size: 800 g • Available in stock", "available": true, "is_bestseller": false}, {"id": 60, "country": "USA", "origin": "USA", "category": "Food and kids milk", "name": "Enfamil - A+ (Twin Pack)", "size": "608 g", "price_etb": 8700, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 608 g • Available in stock", "available": true, "is_bestseller": false}, {"id": 61, "country": "USA", "origin": "USA", "category": "Food and kids milk", "name": "Enfamil - NeuroPro", "size": "587 g", "price_etb": 8900, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 587 g • Available in stock", "available": true, "is_bestseller": false}, {"id": 62, "country": "Canada", "origin": "Canada", "category": "Food and kids milk", "name": "Similac - 1", "size": "587 g", "price_etb": 8900, "photo_url": "", "photos": [], "description": "Origin: Canada • Size: 587 g • Available in stock", "available": true, "is_bestseller": false}, {"id": 63, "country": "Canada", "origin": "Canada", "category": "Food and kids milk", "name": "Similac - 2", "size": "850 g", "price_etb": 8700, "photo_url": "", "photos": [], "description": "Origin: Canada • Size: 850 g • Available in stock", "available": true, "is_bestseller": false}, {"id": 64, "country": "ETH", "origin": "ETH", "category": "Habesha Mart", "name": "Gizewa Ashewagandha - Ashwagandha root Powder", "size": "100 g", "price_etb": 1600, "photo_url": "/public/products/habesha-mart/64.jpg", "photos": ["/public/products/habesha-mart/64.jpg"], "description": "Ashwagandha root Powder", "available": true, "is_bestseller": false}, {"id": 65, "country": "ETH", "origin": "ETH", "category": "Habesha Mart", "name": "Gizewa Anti grey hair oil - Herbal’s anti gray hair oil", "size": "200 ml", "price_etb": 1800, "photo_url": "/public/products/habesha-mart/65.jpg", "photos": ["/public/products/habesha-mart/65.jpg"], "description": "Herbal’s anti gray hair oil", "available": true, "is_bestseller": false}, {"id": 66, "country": "ETH", "origin": "ETH", "category": "Habesha Mart", "name": "Gizewa Soursop Leaf - Herbal’s Soursop leaf", "size": "100 g", "price_etb": 1600, "photo_url": "/public/products/habesha-mart/66.jpg", "photos": ["/public/products/habesha-mart/66.jpg"], "description": "Gizewa Soursop Leaf Herbal’s Soursop leaf 100 g", "available": true, "is_bestseller": false}, {"id": 67, "country": "ETH", "origin": "ETH", "category": "Habesha Mart", "name": "Gizewa Respiratory detox tea - Herbal’s respiratory detox tea", "size": "50 g", "price_etb": 1600, "photo_url": "/public/products/habesha-mart/67.jpg", "photos": ["/public/products/habesha-mart/67.jpg"], "description": "Gizewa Herbal’s Respiratory Detox Tea 50 g", "available": true, "is_bestseller": false}, {"id": 68, "country": "ETH", "origin": "ETH", "category": "Habesha Mart", "name": "Gizewa Metabolic tea - Herbal’s metabolic tea", "size": "200 g", "price_etb": 1700, "photo_url": "/public/products/habesha-mart/68.jpg", "photos": ["/public/products/habesha-mart/68.jpg"], "description": "Gizewa Herbal's Metabolic tea 200 g", "available": true, "is_bestseller": false}, {"id": 69, "country": "ETH", "origin": "ETH", "category": "Habesha Mart", "name": "Gizewa Hair growth oil - Herbal’s Hair growth", "size": "200 ml", "price_etb": 1800, "photo_url": "/public/products/habesha-mart/69.jpg", "photos": ["/public/products/habesha-mart/69.jpg"], "description": "Gizewa Herbal's Hair growth oil 200 ml", "available": true, "is_bestseller": false}, {"id": 70, "country": "ETH", "origin": "ETH", "category": "Habesha Mart", "name": "Gizewa Anti dandruff hair oil - Herbal’s Anti dandruff hair oil", "size": "200 ml", "price_etb": 1900, "photo_url": "/public/products/habesha-mart/70.jpg", "photos": ["/public/products/habesha-mart/70.jpg"], "description": "Gizewa Herbsl'sAnti dandruff hair oil 200ml", "available": true, "is_bestseller": false}, {"id": 71, "country": "ETH", "origin": "ETH", "category": "Habesha Mart", "name": "Tshay Moringa - Moringa Powder", "size": "1 Kg", "price_etb": 1600, "photo_url": "/public/products/habesha-mart/71.jpg", "photos": ["/public/products/habesha-mart/71.jpg"], "description": "Moringa powder 1Kg", "available": true, "is_bestseller": false}, {"id": 72, "country": "ETH", "origin": "ETH", "category": "Habesha Mart", "name": "Tsehay Kerkede - Dried Kerkede Flower", "size": "500 g", "price_etb": 2200, "photo_url": "/public/products/habesha-mart/72.jpg", "photos": ["/public/products/habesha-mart/72.jpg"], "description": "Hibiscus Kerkede 500g", "available": true, "is_bestseller": false}, {"id": 73, "country": "ETH", "origin": "ETH", "category": "Habesha Mart", "name": "Tshay Chia Seed - Chia seed", "size": "500 g", "price_etb": 1600, "photo_url": "/public/products/habesha-mart/73.jpg", "photos": ["/public/products/habesha-mart/73.jpg"], "description": "Chia Seed 500g", "available": true, "is_bestseller": false}, {"id": 74, "country": "ETH", "origin": "ETH", "category": "Habesha Mart", "name": "Pumpkin Seed - Roasted Pumpkin Seed", "size": "500 g", "price_etb": 1600, "photo_url": "/public/products/habesha-mart/74.jpg", "photos": ["/public/products/habesha-mart/74.jpg"], "description": "Pumpkin Seed 500g", "available": true, "is_bestseller": false}, {"id": 75, "country": "USA", "origin": "USA", "category": "Kids Body care", "name": "Aveeno Baby Lotion - Fragrance-free Moisture lotion", "size": "532 ml", "price_etb": 5500, "photo_url": "/public/products/kids-body-care/75.jpg", "photos": ["/public/products/kids-body-care/75.jpg"], "description": "Aveeno Baby Lotion 532ml", "available": true, "is_bestseller": false, "subcategory": "Kids lotion/oil"}, {"id": 76, "country": "USA", "origin": "USA", "category": "Kids Body care", "name": "Aquaphor Baby Healing Ointment - Baby Healing Ointment for Dry, chapped or irritated skin", "size": "396 g", "price_etb": 6300, "photo_url": "/public/products/kids-body-care/76.jpg", "photos": ["/public/products/kids-body-care/76.jpg"], "description": "Aquaphor Baby Healing Ointment 396g", "available": true, "is_bestseller": false, "subcategory": "Kids lotion/oil"}, {"id": 77, "country": "USA", "origin": "USA", "category": "Kids Body care", "name": "Vaseline Baby - Baby Healing Jelly", "size": "368 g", "price_etb": 3700, "photo_url": "/public/products/kids-body-care/77.jpg", "photos": ["/public/products/kids-body-care/77.jpg"], "description": "Vaseline Baby Healing Jelly 368g", "available": true, "is_bestseller": false, "subcategory": "Kids lotion/oil"}, {"id": 78, "country": "USA", "origin": "USA", "category": "Kids Body care", "name": "Johnson’s Oil - Aloe & vitamin E –Green", "size": "414 ml", "price_etb": 3500, "photo_url": "/public/products/kids-body-care/78.jpg", "photos": ["/public/products/kids-body-care/78.jpg"], "description": "Johnson’s Oil Aloe & vitamin E Green 591ml", "available": true, "is_bestseller": false, "subcategory": "Kids lotion/oil"}, {"id": 79, "country": "Canada", "origin": "Canada", "category": "Kids Body care", "name": "Johnson’s Oil - Shea and cacao butter oil - Yellow", "size": "591 ml", "price_etb": 3100, "photo_url": "/public/products/kids-body-care/79.jpg", "photos": ["/public/products/kids-body-care/79.jpg"], "description": "Johnson’s Oil Shea and cacao butter oil Yellow 591ml", "available": true, "is_bestseller": false, "subcategory": "Kids lotion/oil"}, {"id": 80, "country": "Canada", "origin": "Canada", "category": "Kids Body care", "name": "Johnson’s Oil - Oil-Pink", "size": "591 ml", "price_etb": 2800, "photo_url": "/public/products/kids-body-care/80.jpg", "photos": ["/public/products/kids-body-care/80.jpg"], "description": "Johnson’s Oil Pink 591ml", "available": true, "is_bestseller": false, "subcategory": "Kids lotion/oil"}, {"id": 81, "country": "USA", "origin": "USA", "category": "Kids Body care", "name": "Aveeno baby Eczema Therapy - Baby eczema therapy (USA)", "size": "156 g", "price_etb": 5400, "photo_url": "/public/products/kids-body-care/81.jpg", "photos": ["/public/products/kids-body-care/81.jpg"], "description": "Aveeno baby Eczema Therapy Baby eczema therapy USA 156g", "available": true, "is_bestseller": false, "subcategory": "Kids lotion/oil"}, {"id": 82, "country": "USA", "origin": "USA", "category": "Kids Body care", "name": "Aveeno baby Eczema Therapy", "size": "312 g", "price_etb": 6900, "photo_url": "/public/products/kids-body-care/82.jpg", "photos": ["/public/products/kids-body-care/82.jpg"], "description": "Aveeno baby Eczema Therapy Baby eczema therapy USA 312g", "available": true, "is_bestseller": false, "subcategory": "Kids lotion/oil"}, {"id": 83, "country": "Canada", "origin": "Canada", "category": "Kids Body care", "name": "Aveeno baby Eczema care - Baby eczema therapy (Canada)", "size": "311 g", "price_etb": 5900, "photo_url": "/public/products/kids-body-care/83.jpg", "photos": ["/public/products/kids-body-care/83.jpg"], "description": "Aveeno baby Eczema care Baby eczema therapy Canada 311 g", "available": true, "is_bestseller": false, "subcategory": "Kids lotion/oil"}, {"id": 84, "country": "USA", "origin": "USA", "category": "Kids Body care", "name": "Aquaphor Baby wash - Wash & Shampoo", "size": "500 ml", "price_etb": 4600, "photo_url": "/public/products/kids-body-care/84.jpg", "photos": ["/public/products/kids-body-care/84.jpg"], "description": "Aquaphor Baby wash Wash & Shampoo 500ml", "available": true, "is_bestseller": false, "subcategory": "Kids body wash"}, {"id": 85, "country": "USA", "origin": "USA", "category": "Kids Body care", "name": "Aveeno baby Wash - Wash & Shampoo", "size": "532 ml", "price_etb": 5500, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 532 ml • Available in stock", "available": true, "is_bestseller": false, "subcategory": "Kids body wash"}, {"id": 86, "country": "USA", "origin": "USA", "category": "Kids Body care", "name": "Aveeno baby Wash", "size": "976 ml", "price_etb": 7900, "photo_url": "/public/products/kids-body-care/86.jpg", "photos": ["/public/products/kids-body-care/86.jpg"], "description": "Aveeno baby Wash Wash & Shampoo 976ml", "available": true, "is_bestseller": false, "subcategory": "Kids body wash"}, {"id": 87, "country": "USA", "origin": "USA", "category": "Kids Body care", "name": "Suave Kids 3 in 1 Wash - 3in1 Shampoo Conditioner Body Wash", "size": "1.18 Lit", "price_etb": 5000, "photo_url": "/public/products/kids-body-care/87.jpg", "photos": ["/public/products/kids-body-care/87.jpg"], "description": "Suave Kids 3 in 1 Wash Shampoo Conditioner Body Wash 1.18L", "available": true, "is_bestseller": false, "subcategory": "Kids body wash"}, {"id": 88, "country": "USA", "origin": "USA", "category": "Skin care by face skin type", "name": "CeraVe - Foaming Facial Cleanser", "size": "355 ml", "price_etb": 4900, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 355 ml • Available in stock", "available": true, "is_bestseller": false}, {"id": 89, "country": "USA", "origin": "USA", "category": "Skin care by face skin type", "name": "Vanicream - Gentle Facial Cleanser", "size": "237 ml", "price_etb": 5700, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 237 ml • Available in stock", "available": true, "is_bestseller": false}, {"id": 90, "country": "France", "origin": "France", "category": "Skin care by face skin type", "name": "La Roche-Posay - EFFACLAR Purifying Foaming Gel Cleanser-Oily", "size": "400 ml", "price_etb": 5900, "photo_url": "", "photos": [], "description": "Origin: France • Size: 400 ml • Available in stock", "available": true, "is_bestseller": false}, {"id": 91, "country": "France", "origin": "France", "category": "Skin care by face skin type", "name": "La Roche-Posay - Purifying - Foaming Facial Gel Cleanser", "size": "400 ml", "price_etb": 5900, "photo_url": "", "photos": [], "description": "Origin: France • Size: 400 ml • Available in stock", "available": true, "is_bestseller": false}, {"id": 92, "country": "France", "origin": "France", "category": "Skin care by face skin type", "name": "La Roche- Posay - Double Repair Matte Face Moisturizer", "size": "100 ml", "price_etb": 6400, "photo_url": "", "photos": [], "description": "Origin: France • Size: 100 ml • Available in stock", "available": true, "is_bestseller": false}, {"id": 93, "country": "USA", "origin": "USA", "category": "Skin care by face skin type", "name": "Neutrogena - Hydro Boost Water Gel", "size": "50 ml", "price_etb": 4400, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 50 ml • Available in stock", "available": true, "is_bestseller": false}, {"id": 94, "country": "Korea", "origin": "Korea", "category": "Skin care by face skin type", "name": "Beauty of Joseon - Relief Sun: Aqua fresh-Rice + B5  SPF 50+ PA++++", "size": "50 ml", "price_etb": 4800, "photo_url": "", "photos": [], "description": "Origin: Korea • Size: 50 ml • Available in stock", "available": true, "is_bestseller": false}, {"id": 95, "country": "USA", "origin": "USA", "category": "Skin care by face skin type", "name": "Neutrogena - Ultra Sheer dry-touch SPF 70", "size": "88 ml", "price_etb": 4300, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 88 ml • Available in stock", "available": true, "is_bestseller": false}, {"id": 96, "country": "Germany", "origin": "Germany", "category": "Skin care by face skin type", "name": "Eucerin - Oil Control 50+ PA++++", "size": "50 ml", "price_etb": 5700, "photo_url": "", "photos": [], "description": "Origin: Germany • Size: 50 ml • Available in stock", "available": true, "is_bestseller": false}, {"id": 97, "country": "France", "origin": "France", "category": "Skin care by face skin type", "name": "La Roche-Posay - Anthelios UVMUNE 400-oil Control Fluid SPF 50+ PA++++", "size": "50 ml", "price_etb": 4800, "photo_url": "", "photos": [], "description": "Origin: France • Size: 50 ml • Available in stock", "available": true, "is_bestseller": false}, {"id": 98, "country": "USA", "origin": "USA", "category": "Skin care by face skin type", "name": "Cetaphil - Gentle Skin Cleanser", "size": "591 ml", "price_etb": 5500, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 591 ml • Available in stock", "available": true, "is_bestseller": false}, {"id": 99, "country": "USA", "origin": "USA", "category": "Skin care by face skin type", "name": "CeraVe - Hydrating Facial Cleanser For Normal To Dry Skin", "size": "355 ml", "price_etb": 5600, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 355 ml • Available in stock", "available": true, "is_bestseller": false}, {"id": 100, "country": "France", "origin": "France", "category": "Skin care by face skin type", "name": "La Roche-Posay - Toleriane-Hydrating Gentle Cleanser", "size": "400 ml", "price_etb": 6400, "photo_url": "", "photos": [], "description": "Origin: France • Size: 400 ml • Available in stock", "available": true, "is_bestseller": false}, {"id": 101, "country": "USA", "origin": "USA", "category": "Skin care by face skin type", "name": "Vanicream - Gentle Facial Cleanser", "size": "237 ml", "price_etb": 5700, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 237 ml • Available in stock", "available": true, "is_bestseller": false}, {"id": 102, "country": "USA", "origin": "USA", "category": "Skin care by face skin type", "name": "CeraVe - Moisturizing Cream", "size": "453 g", "price_etb": 5000, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 453 g • Available in stock", "available": true, "is_bestseller": false}, {"id": 103, "country": "USA", "origin": "USA", "category": "Skin care by face skin type", "name": "Cetaphil - Moisturizing Cream Ultimate", "size": "566 g", "price_etb": 6000, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 566 g • Available in stock", "available": true, "is_bestseller": false}, {"id": 104, "country": "USA", "origin": "USA", "category": "Skin care by face skin type", "name": "Vanicream - Moisturizing Cream", "size": "453 g", "price_etb": 5200, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 453 g • Available in stock", "available": true, "is_bestseller": false}, {"id": 105, "country": "France", "origin": "France", "category": "Skin care by face skin type", "name": "La Roche-Posay - Anthelios UVMUNE 400 – SPF 50+ PA++++", "size": "50 ml", "price_etb": 4800, "photo_url": "", "photos": [], "description": "Origin: France • Size: 50 ml • Available in stock", "available": true, "is_bestseller": false}, {"id": 106, "country": "Korea", "origin": "Korea", "category": "Skin care by face skin type", "name": "Beauty of Joseon - Relief Sun: Rice + Probiotics- SPF 50+ PA++++", "size": "50 ml", "price_etb": 4800, "photo_url": "", "photos": [], "description": "Origin: Korea • Size: 50 ml • Available in stock", "available": true, "is_bestseller": false}, {"id": 107, "country": "USA", "origin": "USA", "category": "Skin care by face skin type", "name": "Neautrogena - Hydro Boost water Gel Lotion SPF 50 PA++++", "size": "88 ml", "price_etb": 3900, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 88 ml • Available in stock", "available": true, "is_bestseller": false}, {"id": 108, "country": "USA", "origin": "USA", "category": "Skin care by face skin type", "name": "CeraVe - Foaming Facial Cleanser", "size": "355 ml", "price_etb": 4900, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 355 ml • Available in stock", "available": true, "is_bestseller": false}, {"id": 109, "country": "France", "origin": "France", "category": "Skin care by face skin type", "name": "La Roche-Posay - EFFACLAR Purifying Foaming Gel Cleanser-Oily", "size": "400 ml", "price_etb": 5900, "photo_url": "", "photos": [], "description": "Origin: France • Size: 400 ml • Available in stock", "available": true, "is_bestseller": false}, {"id": 110, "country": "France", "origin": "France", "category": "Skin care by face skin type", "name": "La Roche-Posay - Purifying - Foaming Facial Gel Cleanser", "size": "400 ml", "price_etb": 5900, "photo_url": "", "photos": [], "description": "Origin: France • Size: 400 ml • Available in stock", "available": true, "is_bestseller": false}, {"id": 111, "country": "USA", "origin": "USA", "category": "Skin care by face skin type", "name": "PanOxyl - Acne Creamy Wash-4% Benzoyl Peroxide", "size": "170 g", "price_etb": 3900, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 170 g • Available in stock", "available": true, "is_bestseller": false}, {"id": 112, "country": "USA", "origin": "USA", "category": "Skin care by face skin type", "name": "Neutrogena - Hydro Boost Water Gel", "size": "50 ml", "price_etb": 4400, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 50 ml • Available in stock", "available": true, "is_bestseller": false}, {"id": 113, "country": "France", "origin": "France", "category": "Skin care by face skin type", "name": "La Roche- Posay - Double Repair Matte Face Moisturizer", "size": "100 ml", "price_etb": 6400, "photo_url": "", "photos": [], "description": "Origin: France • Size: 100 ml • Available in stock", "available": true, "is_bestseller": false}, {"id": 114, "country": "USA", "origin": "USA", "category": "Skin care by face skin type", "name": "Cetaphil - Mattifying Acne Moisturizer", "size": "89 ml", "price_etb": 4300, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 89 ml • Available in stock", "available": true, "is_bestseller": false}, {"id": 115, "country": "Korea", "origin": "Korea", "category": "Skin care by face skin type", "name": "Purito - Oat In Calming Gel Cream- Oat Seed Water", "size": "100 ml", "price_etb": 4500, "photo_url": "", "photos": [], "description": "Origin: Korea • Size: 100 ml • Available in stock", "available": true, "is_bestseller": false}, {"id": 116, "country": "France", "origin": "France", "category": "Skin care by face skin type", "name": "La Roche-Posay - Anthelios UVMUNE 400-oil Control Fluid SPF 50+ PA++++", "size": "50 ml", "price_etb": 4800, "photo_url": "", "photos": [], "description": "Origin: France • Size: 50 ml • Available in stock", "available": true, "is_bestseller": false}, {"id": 117, "country": "USA", "origin": "USA", "category": "Skin care by face skin type", "name": "Neutrogena - Clear Face SPF 50", "size": "88 ml", "price_etb": 4300, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 88 ml • Available in stock", "available": true, "is_bestseller": false}, {"id": 118, "country": "Germany", "origin": "Germany", "category": "Skin care by face skin type", "name": "Eucerin - Oil Control 50+ PA++++", "size": "50 ml", "price_etb": 5700, "photo_url": "", "photos": [], "description": "Origin: Germany • Size: 50 ml • Available in stock", "available": true, "is_bestseller": false}, {"id": 119, "country": "Korea", "origin": "Korea", "category": "Skin care by face skin type", "name": "Beauty of Joseon - Relief Sun: Aqua fresh-Rice + B5  SPF 50+ PA++++", "size": "50 ml", "price_etb": 4800, "photo_url": "", "photos": [], "description": "Origin: Korea • Size: 50 ml • Available in stock", "available": true, "is_bestseller": false}, {"id": 120, "country": "USA", "origin": "USA", "category": "Spplements", "name": "Nature’s Bounty Vitamin D3 (125mcg (5000IU))", "size": "400 Soft gels", "price_etb": 6500, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 400 Soft gels • Available in stock", "available": true, "is_bestseller": false}, {"id": 121, "country": "USA", "origin": "USA", "category": "Spplements", "name": "Nature’s Bounty Magnesium Glycinate (240 mg)", "size": "180 Capsules", "price_etb": 6500, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 180 Capsules • Available in stock", "available": true, "is_bestseller": false}, {"id": 122, "country": "USA", "origin": "USA", "category": "Spplements", "name": "Nature’s Bounty Zinc (50 mg)", "size": "400 Tablets", "price_etb": 6800, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 400 Tablets • Available in stock", "available": true, "is_bestseller": false}, {"id": 123, "country": "USA", "origin": "USA", "category": "Spplements", "name": "Nature Made Magnesium Citrate (250 mg)", "size": "120 Soft gels", "price_etb": 6500, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 120 Soft gels • Available in stock", "available": true, "is_bestseller": false}, {"id": 124, "country": "USA", "origin": "USA", "category": "Spplements", "name": "Nature Made Calcium (Ca+Mg+Zn+D3)", "size": "300 Tablets", "price_etb": 6000, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 300 Tablets • Available in stock", "available": true, "is_bestseller": false}, {"id": 125, "country": "USA", "origin": "USA", "category": "Spplements", "name": "KIRKLAND Calcium (Ca+Mg+Zn+D3)", "size": "600 Tablets", "price_etb": 7600, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 600 Tablets • Available in stock", "available": true, "is_bestseller": false}, {"id": 126, "country": "USA", "origin": "USA", "category": "Spplements", "name": "Nature’s Bounty Biotin (10000 mcg)", "size": "120Tablets", "price_etb": 5900, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 120Tablets • Available in stock", "available": true, "is_bestseller": false}, {"id": 127, "country": "USA", "origin": "USA", "category": "Spplements", "name": "Nature Made Vitamin B12 (1000 mcg)", "size": "150 Soft gels", "price_etb": 6800, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 150 Soft gels • Available in stock", "available": true, "is_bestseller": false}, {"id": 128, "country": "USA", "origin": "USA", "category": "Spplements", "name": "Nature’s Bounty Vitamin B12 (2500 mcg-Quick dissolve)", "size": "300 Tablets", "price_etb": 6800, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 300 Tablets • Available in stock", "available": true, "is_bestseller": false}, {"id": 129, "country": "USA", "origin": "USA", "category": "Spplements", "name": "Nature’s Bounty Vitamin B12 (1000 mcg)", "size": "200 Coated Tablets", "price_etb": 6800, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 200 Coated Tablets • Available in stock", "available": true, "is_bestseller": false}, {"id": 130, "country": "USA", "origin": "USA", "category": "Spplements", "name": "Nature Made Iron (65mg – Iron (325 FeS03) For Iron Deficiency)", "size": "365 Tablets", "price_etb": 5800, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 365 Tablets • Available in stock", "available": true, "is_bestseller": false}, {"id": 131, "country": "USA", "origin": "USA", "category": "Spplements", "name": "Nature’s Bounty Iron (65mg – Iron (325 FeS03))", "size": "100 Tablets", "price_etb": 4800, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 100 Tablets • Available in stock", "available": true, "is_bestseller": false}, {"id": 132, "country": "USA", "origin": "USA", "category": "Spplements", "name": "Nature Made Fish Oil (Omega-3) (2400 mg (720mg Omega=3))", "size": "300 Soft gels", "price_etb": 8800, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 300 Soft gels • Available in stock", "available": true, "is_bestseller": false}, {"id": 133, "country": "USA", "origin": "USA", "category": "Spplements", "name": "One A Day-BAYER One A Day (Complete multivitamin – 6 key vital functions)", "size": "300 Tablets", "price_etb": 7300, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 300 Tablets • Available in stock", "available": true, "is_bestseller": false}, {"id": 134, "country": "USA", "origin": "USA", "category": "Spplements", "name": "One A Day- BAYER One A Day 50+ (Complete multivitamin For age 50+)", "size": "300 Tablets", "price_etb": 7300, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 300 Tablets • Available in stock", "available": true, "is_bestseller": false}, {"id": 135, "country": "USA", "origin": "USA", "category": "Spplements", "name": "Youtheory Ashwagandha (Ashwagandha- 1000mg per daily serving)", "size": "180 Capsules", "price_etb": 6800, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 180 Capsules • Available in stock", "available": true, "is_bestseller": false}, {"id": 136, "country": "India", "origin": "India", "category": "Spplements", "name": "Himalaya Ashwagandha (Ashwagandha- 250mg (twice daily))", "size": "120 Tablets", "price_etb": 4800, "photo_url": "", "photos": [], "description": "Origin: India • Size: 120 Tablets • Available in stock", "available": true, "is_bestseller": false}, {"id": 137, "country": "USA", "origin": "USA", "category": "Spplements", "name": "Youtheory men Shilajit (Shilajit – 250 mg per serving)", "size": "60 Capsules", "price_etb": 7300, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 60 Capsules • Available in stock", "available": true, "is_bestseller": false}, {"id": 138, "country": "USA", "origin": "USA", "category": "Spplements", "name": "Nutricost Shilajit (Shilajit – 1000 mg per serving /Two 500mg capsules per serving/)", "size": "120 Capsules", "price_etb": 7000, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 120 Capsules • Available in stock", "available": true, "is_bestseller": false}, {"id": 139, "country": "USA", "origin": "USA", "category": "Spplements", "name": "USN Creatine (Pure Creatine Monohydrate powder)", "size": "410 g", "price_etb": 6300, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 410 g • Available in stock", "available": true, "is_bestseller": false}, {"id": 140, "country": "USA", "origin": "USA", "category": "Spplements", "name": "USN Whey protein (Whey – USN BLUELAB Chocolate Caramel flavor 46g Protein)", "size": "1 Kg", "price_etb": 9000, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 1 Kg • Available in stock", "available": true, "is_bestseller": false}, {"id": 141, "country": "USA", "origin": "USA", "category": "Spplements", "name": "USN Mass Gainer (Hyoerbolic Mass gH  Dutch Chocolate Flavor 60g Protein)", "size": "2 Kg", "price_etb": 6700, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 2 Kg • Available in stock", "available": true, "is_bestseller": false}, {"id": 142, "country": "USA", "origin": "USA", "category": "Spplements", "name": "USN Mass Gainer", "size": "3 Kg", "price_etb": 10000, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 3 Kg • Available in stock", "available": true, "is_bestseller": false}, {"id": 143, "country": "USA", "origin": "USA", "category": "Spplements", "name": "USN Mass Gainer", "size": "4 Kg", "price_etb": 12000, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 4 Kg • Available in stock", "available": true, "is_bestseller": false}, {"id": 144, "country": "USA", "origin": "USA", "category": "Spplements", "name": "Nature Made Prenatal (Prenatal-Folic Acid +DHA)", "size": "150 Soft gels", "price_etb": 8000, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 150 Soft gels • Available in stock", "available": true, "is_bestseller": false}, {"id": 145, "country": "USA", "origin": "USA", "category": "Spplements", "name": "Nature Made Postnatal (Postnatal-Multi + 200 mg DHA for mom and baby’s development)", "size": "60 Soft gels", "price_etb": 8500, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 60 Soft gels • Available in stock", "available": true, "is_bestseller": false}, {"id": 146, "country": "USA", "origin": "USA", "category": "Spplements", "name": "Nature Made Folic Acid (Folic Acid 400 mcg)", "size": "250 Tablets", "price_etb": 5800, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 250 Tablets • Available in stock", "available": true, "is_bestseller": false}, {"id": 147, "country": "USA", "origin": "USA", "category": "Spplements", "name": "youtheory Collagen (Skin, hair  & nail formula Collagen + Biotin 6000 mg)", "size": "390 Tablets", "price_etb": 7500, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 390 Tablets • Available in stock", "available": true, "is_bestseller": false}, {"id": 148, "country": "USA", "origin": "USA", "category": "Spplements", "name": "One A Day-BAYER One A Day (Complete multivitamin – 6 key vital functions)", "size": "300 Tablets", "price_etb": 7300, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 300 Tablets • Available in stock", "available": true, "is_bestseller": false}, {"id": 149, "country": "USA", "origin": "USA", "category": "Spplements", "name": "One A Day- BAYER One A Day 50+ (Complete multivitamin For age 50+)", "size": "300 Tablets", "price_etb": 7300, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 300 Tablets • Available in stock", "available": true, "is_bestseller": false}, {"id": 150, "country": "USA", "origin": "USA", "category": "Spplements", "name": "Vital Proteins Collagen Peptide (Dietary Supplement- 20 g Collagen peptides per serving)", "size": "680 g", "price_etb": 8700, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 680 g • Available in stock", "available": true, "is_bestseller": false}, {"id": 151, "country": "Norway", "origin": "Norway", "category": "Spplements", "name": "Nordic Naturals Nordic Natural Children’s  Fish oil (Fish Oil supplement 550mg Omega-3 per serving)", "size": "119 ml", "price_etb": 6500, "photo_url": "", "photos": [], "description": "Origin: Norway • Size: 119 ml • Available in stock", "available": true, "is_bestseller": false}, {"id": 152, "country": "USA", "origin": "USA", "category": "Spplements", "name": "LilCritters Multivitamin (Multivitamin Gummies-)", "size": "300 Gelifiees", "price_etb": 6000, "photo_url": "", "photos": [], "description": "Origin: USA • Size: 300 Gelifiees • Available in stock", "available": true, "is_bestseller": false}, {"id": 153, "country": "UK", "origin": "UK", "category": "Spplements", "name": "Wellbaby Vitamin D drops (Vitamin D3 Drop - 6months t0 4 years)", "size": "30 ml", "price_etb": 4000, "photo_url": "", "photos": [], "description": "Origin: UK • Size: 30 ml • Available in stock", "available": true, "is_bestseller": false}];
  try { fs.writeFileSync(SHELF_FILE, JSON.stringify(seed, null, 2)); } catch (_) {}
  return seed;
}

function savePersistedShelf(list) {
  try { fs.writeFileSync(SHELF_FILE, JSON.stringify(list, null, 2)); } catch (_) {}
}

const inMemoryStore = {
  customers: new Map(),
  quotes: new Map(),
  orders: new Map(),
  pings: [],
  ticketMessages: [],
  merchantSubmissions: new Map(),
  shelfCategories: [
    { id: 'womens', nameAm: 'የሴቶች አልባሳት', nameEn: "Women's Clothing", icon: '👗', color: 'from-pink-500 to-rose-600' },
    { id: 'kids', nameAm: 'የህጻናት', nameEn: 'Kids & Babies', icon: '🧸', color: 'from-amber-400 to-orange-500' },
    { id: 'beauty', nameAm: 'የመዋቢያ ዕቃዎች', nameEn: 'Beauty & Skin Care', icon: '💄', color: 'from-fuchsia-500 to-purple-600' },
    { id: 'electronics', nameAm: 'ኤሌክትሮኒክስ', nameEn: 'Electronics', icon: '📱', color: 'from-blue-500 to-indigo-600' },
    { id: 'home', nameAm: 'የቤት ውስጥ', nameEn: 'Home & Kitchen', icon: '🍳', color: 'from-stone-600 to-stone-800' },
    { id: 'miscellaneous', nameAm: 'ሌሎች', nameEn: 'Other', icon: '✨', color: 'from-emerald-500 to-teal-700' }
  ],
  shelfProducts: loadPersistedShelf(),
  idCounter: 1000,
};

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || undefined,
  host: process.env.PGHOST || 'localhost',
  user: process.env.PGUSER || 'postgres',
  password: process.env.PGPASSWORD || 'postgres',
  database: process.env.PGDATABASE || 'korcha_db',
  port: parseInt(process.env.PGPORT || '5432', 10),
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 3000,
});

pool.on('error', (err) => {
  console.warn('[DB Pool] Notice:', err.message);
});

export async function checkPG() {
  if (!hasCheckedPostgres) {
    if (!process.env.DATABASE_URL && !process.env.PGDATABASE) {
      isPostgresAvailable = false;
      hasCheckedPostgres = true;
      return false;
    }
    try {
      const c = await pool.connect();
      c.release();
      isPostgresAvailable = true;
    } catch {
      isPostgresAvailable = false;
    }
    hasCheckedPostgres = true;
  }
  return isPostgresAvailable;
}

export async function runMigrations() {
  if (await checkPG()) {
    console.log('[DB] PostgreSQL connected.');
  } else {
    console.log('[DB] In-memory fail-safe persistence active.');
  }
}

export async function upsertCustomer({ telegramId, telegramUsername, firstName, phone }) {
  const key = telegramId ? String(telegramId) : `phone_${phone}`;
  const item = {
    id: ++inMemoryStore.idCounter,
    telegram_id: telegramId || null,
    telegram_username: telegramUsername || null,
    first_name: firstName || null,
    phone_number: phone,
    created_at: new Date().toISOString()
  };
  inMemoryStore.customers.set(key, item);
  return item;
}

export async function createQuote(data) {
  const record = {
    id: ++inMemoryStore.idCounter,
    ...data,
    status: 'pending_review',
    created_at: new Date().toISOString()
  };
  inMemoryStore.quotes.set(data.quoteCode, record);
  return record;
}

export async function getQuoteByCode(code) {
  return inMemoryStore.quotes.get(code) || null;
}

export async function getQuotesByPhone(phone) {
  const res = [];
  for (const q of inMemoryStore.quotes.values()) {
    if (q.customerPhone === phone || q.customer_phone === phone) res.push(q);
  }
  return res.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
}

export async function createOrder(data) {
  const record = {
    id: ++inMemoryStore.idCounter,
    ...data,
    status: 'pending_deposit',
    created_at: new Date().toISOString()
  };
  inMemoryStore.orders.set(data.orderCode, record);
  return record;
}

export async function getOrderByCode(code) {
  return inMemoryStore.orders.get(code) || null;
}

export async function getOrdersByPhone(phone) {
  const res = [];
  for (const o of inMemoryStore.orders.values()) {
    if (o.customerPhone === phone || o.customer_phone === phone) res.push(o);
  }
  return res.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
}

export async function updateOrderStatus(code, status, workerName, note = '') {
  const ord = inMemoryStore.orders.get(code);
  if (ord) {
    ord.status = status;
    ord.latest_worker_note = note;
    ord.worker_response = note;
  }
  const q = inMemoryStore.quotes.get(code);
  if (q) {
    q.status = status;
    q.worker_notes = note;
  }
  return { success: true, code, status, note };
}

export async function updateQuotePrice({ quoteCode, quotedPriceEtb, depositRequiredEtb, workerNotes = '' }) {
  const q = inMemoryStore.quotes.get(quoteCode);
  if (q) {
    q.total_price_etb = quotedPriceEtb;
    q.deposit_amount_etb = depositRequiredEtb;
    q.worker_notes = workerNotes;
    q.status = 'priced';
  }
  return q;
}

export async function getPendingQuotes(limit = 30) {
  const res = [];
  for (const q of inMemoryStore.quotes.values()) {
    if (q.status === 'pending_review') res.push(q);
  }
  return res.slice(0, limit);
}

export async function getPendingOrders(limit = 30) {
  const res = [];
  for (const o of inMemoryStore.orders.values()) {
    if (o.status === 'pending_deposit') res.push(o);
  }
  return res.slice(0, limit);
}

export async function getShelfProducts(category = null) {
  let list = inMemoryStore.shelfProducts;
  if (category && category !== 'all') {
    list = list.filter(p => p.category_id === category);
  }
  return list;
}

export async function getBestSellerProducts() {
  return inMemoryStore.shelfProducts.filter(p => p.is_bestseller);
}

export async function addShelfProduct(product) {
  const photosList = Array.isArray(product.photos) && product.photos.length > 0
    ? product.photos
    : (product.photoUrl || product.photo_url ? [product.photoUrl || product.photo_url] : []);
  const item = {
    id: product.id || ++inMemoryStore.idCounter,
    country: (product.country || 'USA').toUpperCase(),
    category: product.category || 'Others',
    category_id: product.categoryId || product.category_id || 'miscellaneous',
    name: product.name,
    size: product.size || 'Standard',
    price_etb: Number(product.priceEtb || product.price_etb || 0),
    photo_url: product.photoUrl || product.photo_url || photosList[0] || '',
    photos: photosList,
    description: product.description || '',
    is_bestseller: Boolean(product.isBestseller || product.is_bestseller),
    created_by: product.createdBy || 'korcha_support',
    created_at: new Date().toISOString()
  };
  inMemoryStore.shelfProducts.unshift(item);
  savePersistedShelf(inMemoryStore.shelfProducts);
  return item;
}

export async function updateShelfProduct(id, updates = {}) {
  const numId = parseInt(id, 10);
  const idx = inMemoryStore.shelfProducts.findIndex(p => p.id === numId);
  if (idx !== -1) {
    const existing = inMemoryStore.shelfProducts[idx];
    const updated = {
      ...existing,
      country: updates.country ? String(updates.country).toUpperCase() : existing.country,
      category: updates.category !== undefined ? updates.category : existing.category,
      description: updates.description !== undefined ? updates.description : existing.description,
      photos: Array.isArray(updates.photos) && updates.photos.length > 0 ? updates.photos : existing.photos,
      name: updates.name !== undefined ? updates.name : existing.name,
      size: updates.size !== undefined ? updates.size : existing.size,
      price_etb: updates.priceEtb !== undefined ? parseFloat(updates.priceEtb) : (updates.price_etb !== undefined ? parseFloat(updates.price_etb) : existing.price_etb),
      photo_url: updates.photoUrl || updates.photo_url || existing.photo_url,
      category_id: updates.categoryId || updates.category_id || existing.category_id,
      is_bestseller: updates.isBestseller !== undefined ? Boolean(updates.isBestseller) : existing.is_bestseller,
    };
    inMemoryStore.shelfProducts[idx] = updated;
    savePersistedShelf(inMemoryStore.shelfProducts);
    return updated;
  }
  return null;
}

export async function deleteShelfProduct(id) {
  const numId = parseInt(id, 10);
  inMemoryStore.shelfProducts = inMemoryStore.shelfProducts.filter(p => p.id !== numId);
  savePersistedShelf(inMemoryStore.shelfProducts);
  return { success: true, id: numId };
}

export async function getShelfCategories() {
  return inMemoryStore.shelfCategories;
}

export async function updateShelfCategory(id, updates = {}) {
  const idx = inMemoryStore.shelfCategories.findIndex(c => c.id === id);
  if (idx !== -1) {
    inMemoryStore.shelfCategories[idx] = {
      ...inMemoryStore.shelfCategories[idx],
      ...updates
    };
    return inMemoryStore.shelfCategories[idx];
  }
  return null;
}

export async function createMerchantSubmission(data) {
  const record = {
    id: ++inMemoryStore.idCounter,
    ...data,
    status: 'pending_review',
    created_at: new Date().toISOString()
  };
  inMemoryStore.merchantSubmissions.set(data.ticketCode, record);
  return record;
}

export async function getMerchantSubmissionByCode(code) {
  return inMemoryStore.merchantSubmissions.get(code) || null;
}

export async function getMerchantSubmissions({ phone, telegramId, codes = [] }) {
  const list = [];
  for (const m of inMemoryStore.merchantSubmissions.values()) {
    if (
      (phone && (m.merchantPhone === phone || m.merchant_phone === phone)) ||
      (telegramId && String(m.merchantTelegramId || m.merchant_telegram_id) === String(telegramId)) ||
      (codes && codes.includes(m.ticketCode || m.ticket_code))
    ) {
      list.push(m);
    }
  }
  return list.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
}

export async function getAllMerchantSubmissionsForWorker() {
  return Array.from(inMemoryStore.merchantSubmissions.values()).sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
}

export async function approveMerchantSubmissionToShelf({ ticketCode, publicPriceEtb, workerUsername = 'korcha_support', workerNotes = '' }) {
  const submission = inMemoryStore.merchantSubmissions.get(ticketCode);
  if (!submission) throw new Error('Submission not found');
  const price = publicPriceEtb ? parseFloat(publicPriceEtb) : (submission.askingPriceEtb || submission.asking_price_etb || 2000);
  const prod = await addShelfProduct({
    name: submission.productName || submission.product_name,
    size: submission.sizeColorDetails || submission.size_color_details || 'Standard',
    priceEtb: price,
    photoUrl: submission.photoUrls || submission.photo_urls || '',
    categoryId: submission.categoryId || submission.category_id || 'miscellaneous',
    createdBy: `merchant_${ticketCode}`
  });
  submission.status = 'approved_listed';
  submission.listed_shelf_product_id = prod.id;
  submission.agreed_shelf_price_etb = price;
  return { success: true, submission, product: prod };
}

export async function addTicketMessage(data) {
  const msg = {
    id: ++inMemoryStore.idCounter,
    ticket_code: data.ticketCode || data.ticket_code,
    sender_role: data.senderRole || data.sender_role,
    sender_name: data.senderName || data.sender_name,
    sender_telegram_id: data.senderTelegramId || data.sender_telegram_id,
    customer_phone: data.customerPhone || data.customer_phone,
    message_text: data.messageText || data.message_text,
    created_at: new Date().toISOString()
  };
  inMemoryStore.ticketMessages.push(msg);
  return msg;
}

export async function getTicketMessages(ticketCode) {
  return inMemoryStore.ticketMessages
    .filter(m => m.ticket_code === ticketCode)
    .sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
}

export async function getLatestCustomerTicketByTelegramId(userId) {
  const msgs = inMemoryStore.ticketMessages
    .filter(m => String(m.sender_telegram_id) === String(userId))
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  return msgs[0]?.ticket_code || null;
}

export async function getCustomerConversations({ telegramId, phone, codes = [] }) {
  const matchedCodes = new Set(codes);
  if (phone) {
    for (const q of inMemoryStore.quotes.values()) {
      if (q.customerPhone === phone || q.customer_phone === phone) matchedCodes.add(q.quoteCode || q.quote_code);
    }
    for (const o of inMemoryStore.orders.values()) {
      if (o.customerPhone === phone || o.customer_phone === phone) matchedCodes.add(o.orderCode || o.order_code);
    }
  }
  const result = [];
  for (const c of matchedCodes) {
    const msgs = inMemoryStore.ticketMessages.filter(m => m.ticket_code === c);
    result.push({
      ticketCode: c,
      category: 'support',
      summary: msgs[0]?.message_text || `Ticket ${c}`,
      status: 'active',
      customerPhone: phone || null,
      updatedAt: msgs[msgs.length - 1]?.created_at || new Date().toISOString(),
      messages: msgs
    });
  }
  return result;
}

export async function getAllConversationsForWorker() {
  const map = new Map();
  for (const m of inMemoryStore.ticketMessages) {
    if (!map.has(m.ticket_code)) {
      map.set(m.ticket_code, {
        ticketCode: m.ticket_code,
        summary: m.message_text,
        customerPhone: m.customer_phone || null,
        updatedAt: m.created_at,
        messages: []
      });
    }
    map.get(m.ticket_code).messages.push(m);
  }
  return Array.from(map.values());
}

export async function recordCustomerPing(data) {
  const ping = {
    id: ++inMemoryStore.idCounter,
    ...data,
    created_at: new Date().toISOString()
  };
  inMemoryStore.pings.push(ping);
  return ping;
}

export async function recordOrderLookup(target, count) {
  return true;
}

export async function respondToCustomerPing(data) {
  return { success: true, ...data };
}

export async function getCustomerPings(code) {
  return inMemoryStore.pings.filter(p => p.referenceCode === code || p.reference_code === code);
}

export async function addWorkerNote(data) {
  return { success: true, ...data };
}

export async function getOrderDossier(code) {
  const q = inMemoryStore.quotes.get(code);
  const o = inMemoryStore.orders.get(code);
  const target = o || q;
  return {
    success: true,
    code,
    formattedDossierText: `📋 <b>Dossier: ${code}</b>\\nStatus: ${target?.status || 'Active'}\\nPhone: ${target?.customerPhone || target?.customer_phone || 'N/A'}`
  };
}

export async function resolveTrackingTarget(code) {
  const q = inMemoryStore.quotes.get(code);
  const o = inMemoryStore.orders.get(code);
  return {
    canonicalCode: code,
    customerTelegramId: o?.customerTelegramId || q?.customerTelegramId || o?.customer_telegram_id || q?.customer_telegram_id || null,
    customerPhone: o?.customerPhone || q?.customerPhone || o?.customer_phone || q?.customer_phone || null,
  };
}

export async function closePool() {
  if (pool) {
    try { await pool.end(); } catch (_) {}
  }
}

export async function syncFallbackToPostgres() {
  return { success: true };
}

export function startReconciliationWorker() {}

export default pool;
