"""Menu catalog shared by the web pages and all API clients.

"art" is the picture of the dish, a file in assets/dishes: "kaprao" is kaprao.svg, and a photo is named
with its extension, such as "mango.jpg" (square looks best). Leave it out and the emoji is served on a plate.
"""

MENU = [
    {"id": 1, "name": "ข้าวกะเพราไก่ไข่ดาว", "desc": "ไก่ผัดกะเพราหอม ๆ เสิร์ฟพร้อมไข่ดาวกรอบ", "price": 69, "emoji": "🍳", "art": "kaprao", "cat": "จานเดียว", "tag": "ขายดี", "tone": "gold"},
    {"id": 2, "name": "ข้าวหมูทอดกระเทียม", "desc": "หมูหมักนุ่มทอดกระเทียมหอม เสิร์ฟพร้อมข้าวสวย", "price": 75, "emoji": "🍖", "art": "garlicpork", "cat": "จานเดียว", "tag": "แนะนำ", "tone": ""},
    {"id": 3, "name": "ข้าวผัดกุ้ง", "desc": "ข้าวผัดหอมกระทะ กุ้งตัวโตและผักสด", "price": 89, "emoji": "🍤", "art": "friedrice", "cat": "จานเดียว", "tag": "", "tone": "pink"},
    {"id": 4, "name": "ผัดไทยกุ้งสด", "desc": "เส้นจันท์เหนียวนุ่ม ซอสผัดไทยสูตรเฉพาะ", "price": 95, "emoji": "🍜", "art": "padthai", "cat": "เส้น", "tag": "ยอดนิยม", "tone": "gold"},
    {"id": 5, "name": "ต้มยำกุ้งน้ำข้น", "desc": "ต้มยำรสจัดจ้าน กุ้งสด เห็ดฟางและสมุนไพร", "price": 129, "emoji": "🍲", "art": "tomyum", "cat": "กับข้าว", "tag": "", "tone": "pink"},
    {"id": 6, "name": "แกงเขียวหวานไก่", "desc": "แกงกะทิเข้มข้น หอมใบโหระพาและมะเขือ", "price": 99, "emoji": "🥘", "art": "greencurry", "cat": "กับข้าว", "tag": "", "tone": "green"},
    {"id": 7, "name": "ชาไทยเย็น", "desc": "ชาไทยหอมเข้มข้น หวานมันกำลังดี", "price": 45, "emoji": "🧋", "art": "thaitea", "cat": "เครื่องดื่ม", "tag": "", "tone": "pink"},
    {"id": 8, "name": "น้ำมะนาวโซดา", "desc": "มะนาวสดเปรี้ยวซ่า ดื่มแล้วสดชื่น", "price": 40, "emoji": "🍋", "art": "limesoda", "cat": "เครื่องดื่ม", "tag": "", "tone": "green"},
]

MENU_BY_ID = {item["id"]: item for item in MENU}
