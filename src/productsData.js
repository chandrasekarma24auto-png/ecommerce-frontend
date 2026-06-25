const products = [
    {
        id:"lap1",
        name:"HP Pavilion 15",
        category:"Laptops",
        price: "₹"+75000,
        image:"https://guide-images.cdn.ifixit.com/igi/uWTVFNLgXLrDaFAf.medium",
        description:"HP Pavilion 15 is a powerful laptop with Intel Core i7 processor, 16GB RAM, and 512GB SSD storage. It features a 15.6-inch Full HD display and comes with Windows 10 pre-installed."
    },
    {
        id:"lap2",
        name:"Dell XPS 13",
        category:"Laptops",
        price: "₹"+95000,
        image:"https://dellstatic.luroconnect.com/media/catalog/product/cache/dd2a0577161cfa9edc1f09acc4e3c944/d/e/dell-dc15255-laptop-slver_1.png",
        description:"Dell XPS 13 is a premium laptop with Intel Core i7 processor, 16GB RAM, and 512GB SSD storage. It features a 13.4-inch Ultra HD display and comes with Windows 10 pre-installed."
    },
    {
        id:"lap3",
        name:"Lenovo ThinkPad X1",
        category:"Laptops",
        price: "₹"+85000,
        image:"https://p2-ofp.static.pub/ShareResource/optimized/pdp/thinkpad/thinkpad-x1-series/len101t0114/thinkpad-x1-carbon-gen-13-aura-edition-14-intel-arl.png?width=1200&height=1200",
        description:"Lenovo ThinkPad X1 is a business laptop with Intel Core i7 processor, 16GB RAM, and 512GB SSD storage. It features a 13.3-inch Retina display and comes with Windows 10 pre-installed."
    },
    {
        id:"mob1",
        name:"Samsung Galaxy S21",
        category:"Mobiles",
        price: "₹"+65000,
        image:"https://s3bg.cashify.in/gpro/uploads/2021/01/05105433/samsung-galaxy-s21-back.jpg?w=320",
        description:"Samsung Galaxy S21 is a flagship smartphone with a 6.2-inch Dynamic AMOLED display, Qualcomm Snapdragon 888 processor, 12GB RAM, and 256GB storage. It comes with a triple camera setup and runs on Android 11."
    },
    {
        id:"mob2",
        name:"iPhone 12",
        category:"Mobiles",
        price: "₹"+75000,
        image:"https://cdn.ovantica.com/cdn-cgi/image/width=600,quality=80,format=auto/images/iphone-12-128gb-green-1-removebg-preview.png",
        description:"iPhone 12 is a flagship smartphone with a 6.1-inch Super Retina XDR display, A14 Bionic chip, 128GB storage. It comes with a dual camera setup and runs on iOS."
    },
    {
        id:"mob3",
        name:"Google Pixel 6",
        category:"Mobiles",
        price: "₹"+55000,
        image:"https://m.media-amazon.com/images/I/715ox7d0qHL._SL1500_.jpg",
        description:"Google Pixel 6 is a flagship smartphone with a 6.4-inch OLED display, Google Tensor chip, 12GB RAM, and 128GB storage. It comes with a dual camera setup and runs on Android 12."
    },
    {
        id:"ear1",
        name:"Apple AirPods Pro",
        category:"Earbuds",
        price: "₹"+25000,
        image:"https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRS4MexazwERi-wXzjOz11mRgBJIBYiuvz9BXcyG33EEwcl9r5H13upAtsnUkiib7oUL8Th0JZE1WnNWSy_WNd373z4Ptcma0tmtxdtyyUNpieI932-Jdma",
        description:"Apple AirPods Pro are wireless earbuds with active noise cancellation, transparency mode, and spatial audio. They feature a custom driver and force sensor for a better listening experience."
    },
    {
        id:"ear2",
        name:"Sony WH-1000XM4",
        category:"Earbuds",
        price: "₹"+30000,
        image:"https://m.media-amazon.com/images/I/61UgZSYRllL._SL1500_.jpg",
        description:"Sony WH-1000XM4 are wireless noise-canceling headphones with industry-leading noise cancellation, 30-hour battery life, and premium sound quality."
    },
    {
        id:"ear3",
        name:"Jabra Elite 75t",
        category:"Earbuds",
        price: "₹"+20000,
        image:"https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTTCKTqUjcMmLqpddvOe1pCbVI6Mv4zsaQjDnETLvEheybVdp30VQlp74IZEzMlzPCUzzhDMuiS65nsL1CpbTXfqWT6vr9auU_ccpnZOJr20HiQmg27UVMuL94",
        description:"Jabra Elite 75t are wireless earbuds with active noise cancellation, 30-hour battery life, and premium sound quality."
    },
    {
        id:"sw1",
        name:"Apple Watch Series 7",
        category:"Smart Watches",
        price: "₹"+25000,
        image:"https://s3ng.cashify.in/cashify/store/product//c4b11d76e30c4deb8f78cd3c3d29810a.jpeg?w=768&dpr=1.3",
        description:"Apple Watch Series 7 is a smartwatch with a 45mm Retina display, all-day battery life, and a range of health and fitness features."
    },
    {
        id:"sw2",
        name:"Samsung Galaxy Watch 4",
        category:"Smart Watches",
        price: "₹"+15000,
        image:"https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTnxobvG792sXCs3sZ_HfL82141eIZLXQyvQxLlE0IOvfIsoRbmcREBQ69q2OD-w8dk0yQc-_QXIeHb792GpKUXlgolNVsBuw",
        description:"Samsung Galaxy Watch 4 is a smartwatch with a 45mm Retina display, all-day battery life, and a range of health and fitness features."
    },
    {
        id:"sw3",
        name:"Google Pixel Watch",
        category:"Smart Watches",
        price: "₹"+45000,
        image:"https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcS09am42ILBDxQnV6VT-zpNENOaonCSiT5QUqL1ZigvxgvsEHG5NzsCeewWd7u8Nf88l6_xXzm8oDNCvlDgE0pJvOmbNUMZMByuhDkiM8TrtlsoeArure_LlQ",
        description:"Google Pixel Watch is a smartwatch with a 45mm Retina display, all-day battery life, and a range of health and fitness features."
    },
];
export default products;