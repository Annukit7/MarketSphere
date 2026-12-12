import {PrismaClient,Role} from "@prisma/client";
import bcrypt from "bcryptjs";
const db=new PrismaClient();
async function main(){
 const passwordHash=await bcrypt.hash("Admin@12345",12);
 await db.user.upsert({where:{email:"admin@marketsphere.local"},update:{},create:{name:"MarketSphere Admin",email:"admin@marketsphere.local",passwordHash,role:Role.ADMIN}});
 const demoUsers=[
  {name:"Demo Seller",email:"seller@marketsphere.local",password:"Seller@12345",role:Role.SELLER},
  {name:"Demo Warehouse Operator",email:"warehouse@marketsphere.local",password:"Warehouse@12345",role:Role.WAREHOUSE},
  {name:"Demo Support Agent",email:"support@marketsphere.local",password:"Support@12345",role:Role.SUPPORT},
  {name:"Demo Customer",email:"customer@marketsphere.local",password:"Customer@12345",role:Role.CUSTOMER}
 ];
 for(const u of demoUsers){const hash=await bcrypt.hash(u.password,12);await db.user.upsert({where:{email:u.email},update:{},create:{name:u.name,email:u.email,passwordHash:hash,role:u.role}})}
 const products=[["Studio Wireless Headphones","Electronics","🎧",6499,24],["Minimal Ceramic Table Lamp","Home","💡",2899,18],["Everyday Canvas Backpack","Fashion","🎒",1899,42],["Smart Fitness Watch","Electronics","⌚",4299,15],["Desk Organizer Set","Home","🗂️",999,60],["Classic Running Shoes","Fashion","👟",3299,21]];
 for(const [name,category,emoji,price,stock] of products) await db.product.upsert({where:{id:"seed-"+String(name).slice(0,8).replaceAll(" ","")},update:{},create:{id:"seed-"+String(name).slice(0,8).replaceAll(" ",""),name:String(name),category:String(category),emoji:String(emoji),price:Number(price),stock:Number(stock),description:"Quality product from a verified marketplace seller."}});
}
main().finally(()=>db.$disconnect());
