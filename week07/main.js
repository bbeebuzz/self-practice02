// เข้าถึง div ที่มี id="demo"
let el = document.getElementById("demo");

// 1. สร้าง <p> ทั้งสามตัว
let p1 = document.createElement("p");
let p2 = document.createElement("p");
let p3 = document.createElement("p");

// 1.5 เพิ่ม attribute format="italic" ให้แต่ละ <p>
p1.setAttribute("format", "italic");
p2.setAttribute("format", "italic");
p3.setAttribute("format", "italic");

// 2. เพิ่มข้อความแบบต่าง ๆ
// 2.1 ใช้ innerHTML → ตัว <i> จะถูกตีความเป็น HTML จริง
p1.innerHTML = "<i>Sample italic Text (innerHTML)</i>";

// 2.2 ใช้ innerText → แสดงเป็น string ดิบ ๆ
p2.innerText = "<i>Sample italic Text (innerText)</i>";

// 2.3 ใช้ textContent → คล้าย innerText แต่จะไม่สนใจการ render style
p3.textContent = "<i>Sample italic Text (textContent)</i>";

// 3. นำทั้งหมดไปต่อท้าย <div id="demo">
el.appendChild(p1);
el.appendChild(p2);
el.appendChild(p3);