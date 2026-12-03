# Triangular Arbitrage Dashboard

Dashboard จำลองการเปรียบเทียบเส้นทางแลกเหรียญ 3 ขั้น (Triangular Arbitrage) บน Exchange เดียว (Binance 1–3) ใช้ข้อมูลราคาจำลอง

## การใช้งาน

```
npm install
npm run dev      # เปิด dev server
npm run build    # build ไปที่ dist/
npm run preview  # ดู build
npm test         # unit tests (vitest)
```

หน้าจอ: เลือก Exchange, ตั้งเงินตั้งต้น (BTC) และค่าธรรมเนียมต่อขั้น (%), คลิกเส้นทางในตารางเพื่อดูรายละเอียดแต่ละขั้น

## โครงสร้าง

- `index.html` – markup
- `src/data.js` – ข้อมูลเส้นทาง/อัตราแลกเปลี่ยนจำลอง
- `src/calc.js` – logic คำนวณ
- `src/format.js` – ตัวช่วยจัดรูปแบบตัวเลข
- `src/main.js` – เชื่อม DOM
- `src/styles.css` – สไตล์
- `tests/` – unit tests
