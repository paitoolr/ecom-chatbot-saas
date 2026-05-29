// 🧠 AI E-commerce Chatbot - Frontend Logic & Bot Simulator

// 1. Initial State Data (Products, Orders, Customers, Messages)
let products = [
    { id: "P001", name: "เสื้อยืดคอกลม Premium Cotton", price: 390, stock: 45, icon: "👕" },
    { id: "P002", name: "กระเป๋าเป้สะพายหลังกันน้ำ", price: 1290, stock: 12, icon: "🎒" },
    { id: "P003", name: "แท่นชาร์จไร้สาย 3-in-1", price: 890, stock: 2, icon: "⚡" },
    { id: "P004", name: "แก้วน้ำเก็บอุณหภูมิมินิมอล", price: 490, stock: 80, icon: "🥤" }
];

let orders = [
    { id: "ORD-9281", customer: "คุณ สมชาย ใจดี", product: "แก้วน้ำเก็บอุณหภูมิมินิมอล", qty: 1, total: 490, status: "confirmed", time: "10:30 น." },
    { id: "ORD-9282", customer: "คุณ กิตติมา สมบูรณ์", product: "กระเป๋าเป้สะพายหลังกันน้ำ", qty: 1, total: 1290, status: "confirmed", time: "11:15 น." },
    { id: "ORD-9283", customer: "คุณ พงศธร รักไทย", product: "เสื้อยืดคอกลม Premium Cotton", qty: 2, total: 780, status: "confirmed", time: "12:45 น." },
    { id: "ORD-9284", customer: "คุณ วิชัย วรโชติ", product: "แท่นชาร์จไร้สาย 3-in-1", qty: 1, total: 890, status: "confirmed", time: "14:20 น." }
];

let customers = [
    { 
        id: "C001", 
        name: "คุณ สอง รู้แผน", 
        avatar: "ส", 
        active: true,
        lastTime: "18:50 น.",
        messages: [
            { sender: "customer", text: "สวัสดีครับ สนใจแท่นชาร์จไร้สาย 3-in-1 ครับ" },
            { sender: "bot", text: "สวัสดีครับคุณ สอง รู้แผน! แท่นชาร์จไร้สาย 3-in-1 ของเรายังมีสินค้าครับ รุ่นนี้ชาร์จเร็วและรองรับทั้งมือถือ สมาร์ทวอทช์ และหูฟังพร้อมกัน ราคาพิเศษเพียง 890 บาทครับ สนใจรับเลยไหมครับ?" }
        ],
        quickQueries: [
            "สั่งซื้อแท่นชาร์จไร้สาย 1 ชิ้น",
            "แจ้งโอนสลิป รหัส K-9281 (สลิปจริง)",
            "แจ้งโอนสลิป รหัส FAKE-002 (สลิปปลอม)",
            "ยังมีสต็อกอยู่กี่ชิ้นครับ?",
            "ขอลดราคา มีคูปองอะไรบ้าง?"
        ]
    },
    { 
        id: "C002", 
        name: "คุณ มะลิวัลย์ กลิ่นหอม", 
        avatar: "ม", 
        active: false,
        lastTime: "17:12 น.",
        messages: [
            { sender: "customer", text: "เสื้อยืดสีขาวมีไซส์ L ไหมคะ" },
            { sender: "bot", text: "สวัสดีค่ะคุณ มะลิวัลย์! เสื้อยืดคอกลม Premium Cotton สีขาวไซส์ L ของเรามีของพร้อมส่งค่ะ เนื้อผ้านุ่ม ใส่สบาย ระบายอากาศได้ดี ราคาตัวละ 390 บาทค่ะ" }
        ],
        quickQueries: [
            "สั่งซื้อเสื้อยืด 1 ตัวค่ะ",
            "ขอดูภาพเสื้อยืดหน่อยค่ะ",
            "มีโปรโมชั่นซื้อ 3 ตัวไหม?"
        ]
    },
    { 
        id: "C003", 
        name: "คุณ ธีรยุทธ รุ่งเรือง", 
        avatar: "ธ", 
        active: false,
        lastTime: "16:05 น.",
        messages: [
            { sender: "customer", text: "มีของส่งวันนี้ไหมครับ" },
            { sender: "bot", text: "สวัสดีครับคุณ ธีรยุทธ! หากสั่งซื้อและชำระเงินก่อนเวลา 14:00 น. ทางเราจัดส่งให้ภายในวันเดียวกันเลยครับ สินค้าจะถึงมือภายใน 1-2 วันทำการครับ" }
        ],
        quickQueries: [
            "ขอดูรายการสินค้าขายดีทั้งหมด",
            "กระเป๋าเป้กันน้ำสีดำมีไหมครับ"
        ]
    }
];

let activeCustomerId = "C001";
let systemPrompt = "";

// 2. Tab Switching Logic
function switchTab(tabId, element) {
    document.querySelectorAll('.tab-pane').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.menu-item').forEach(item => item.classList.remove('active'));
    
    document.getElementById(`tab-${tabId}`).classList.add('active');
    element.classList.add('active');
    
    // Update Page Header Title
    const titleMap = {
        'dashboard': 'ภาพรวมระบบแดชบอร์ด',
        'chat': 'ระบบจำลองแชทลูกค้าจริง',
        'inventory': 'ตารางจัดการคลังสินค้า',
        'orders': 'ตารางรายการคำสั่งซื้อของ AI',
        'settings': 'ตั้งค่าระบบตอบรับ AI'
    };
    document.getElementById('current-tab-title').innerText = titleMap[tabId] || 'ภาพรวมระบบ';
    
    if (tabId === 'dashboard') {
        renderDashboard();
    } else if (tabId === 'chat') {
        renderChatSessions();
        renderChatMessages();
    } else if (tabId === 'inventory') {
        renderInventoryTable();
    } else if (tabId === 'orders') {
        renderOrdersTable();
    }
}

// 3. Render Dashboard Tab
function renderDashboard() {
    // 1. Calculate Stats
    const totalRev = orders.reduce((sum, o) => sum + o.total, 0);
    document.getElementById('dash-revenue').innerText = `฿${totalRev.toLocaleString()}`;
    document.getElementById('dash-orders').innerText = `${orders.length} รายการ`;
    document.getElementById('dash-customers').innerText = `${customers.length + 2} ราย`;
    
    // 2. Render SVG bar charts based on sales
    const chartContainer = document.getElementById('dashboard-chart');
    chartContainer.innerHTML = '';
    
    const dailySales = [
        { label: "จันทร์", val: 890 },
        { label: "อังคาร", val: 1290 },
        { label: "พุธ", val: 490 },
        { label: "พฤหัสฯ", val: 780 },
        { label: "ศุกร์ (วันนี้)", val: totalRev }
    ];
    
    const maxVal = Math.max(...dailySales.map(d => d.val)) || 1000;
    
    dailySales.forEach(d => {
        const heightPct = (d.val / maxVal) * 100;
        const barHtml = `
            <div class="chart-bar-wrapper">
                <span style="font-size:0.75rem; font-weight:700; margin-bottom:0.25rem;">฿${d.val}</span>
                <div class="chart-bar" style="height: ${heightPct}%;"></div>
                <div class="chart-label">${d.label}</div>
            </div>
        `;
        chartContainer.innerHTML += barHtml;
    });
    
    // 3. Populate Recent Customer Activity list
    const activityContainer = document.getElementById('dashboard-recent-activity');
    activityContainer.innerHTML = '';
    
    // Get last active sessions or orders
    customers.forEach(c => {
        const lastMsg = c.messages[c.messages.length - 1];
        const itemHtml = `
            <div class="activity-item">
                <div class="activity-avatar">${c.avatar}</div>
                <div class="activity-details">
                    <h5>${c.name}</h5>
                    <p>${lastMsg ? lastMsg.text : 'เริ่มเปิดแชทเข้ามา...'}</p>
                </div>
                <div class="activity-time">${c.lastTime}</div>
            </div>
        `;
        activityContainer.innerHTML += itemHtml;
    });
}

// 4. Render Live Chat Tab
function renderChatSessions() {
    const list = document.getElementById('chat-session-list');
    list.innerHTML = '';
    
    customers.forEach(c => {
        const lastMsg = c.messages[c.messages.length - 1];
        const lastText = lastMsg ? lastMsg.text : "ไม่มีข้อความ";
        const isActive = c.id === activeCustomerId ? 'active' : '';
        
        const html = `
            <div class="session-item ${isActive}" onclick="selectCustomer('${c.id}')">
                <div class="session-avatar online">${c.avatar}</div>
                <div class="session-info">
                    <div class="session-meta">
                        <span class="session-name">${c.name}</span>
                        <span class="session-time">${c.lastTime}</span>
                    </div>
                    <div class="session-last-msg">${lastText}</div>
                </div>
            </div>
        `;
        list.innerHTML += html;
    });
}

function selectCustomer(id) {
    activeCustomerId = id;
    renderChatSessions();
    renderChatMessages();
}

function renderChatMessages() {
    const activeCust = customers.find(c => c.id === activeCustomerId);
    if (!activeCust) return;
    
    // Update active chat header
    document.getElementById('active-chat-avatar').innerText = activeCust.avatar;
    document.getElementById('active-chat-name').innerText = activeCust.name;
    
    // Populate messages
    const box = document.getElementById('chat-message-box');
    box.innerHTML = '';
    
    activeCust.messages.forEach(m => {
        if (m.isOrderCard) {
            box.innerHTML += `
                <div class="chat-bubble bot">
                    ${m.text}
                    <div class="order-card">
                        <h6>📦 ออเดอร์ปิดการขายสำเร็จ!</h6>
                        <div class="order-card-row">
                            <span>สินค้า:</span>
                            <span>${m.orderDetail.product}</span>
                        </div>
                        <div class="order-card-row">
                            <span>จำนวน:</span>
                            <span>${m.orderDetail.qty} ชิ้น</span>
                        </div>
                        <div class="order-card-row total">
                            <span>ยอดชำระ:</span>
                            <span>฿${m.orderDetail.total}</span>
                        </div>
                    </div>
                </div>
            `;
        } else {
            const senderClass = m.sender === 'customer' ? 'customer' : 'bot';
            box.innerHTML += `<div class="chat-bubble ${senderClass}">${m.text}</div>`;
        }
    });
    
    // Scroll to bottom
    box.scrollTop = box.scrollHeight;
    
    // Populate simulated customer actions (quick query triggers)
    const simActions = document.getElementById('simulator-actions');
    // Keep header text, clear others
    simActions.innerHTML = '<span style="font-size: 0.75rem; color: var(--text-muted); align-self: center; margin-right: 0.5rem; font-weight:600;">จำลองคำสั่งลูกค้า:</span>';
    
    activeCust.quickQueries.forEach(q => {
        const btn = document.createElement('button');
        btn.className = 'btn-sim-text';
        btn.innerText = q;
        btn.onclick = () => simulateCustomerClick(q);
        simActions.appendChild(btn);
    });
}

// 5. Customer Simulation Click
function simulateCustomerClick(text) {
    const activeCust = customers.find(c => c.id === activeCustomerId);
    if (!activeCust) return;
    
    // Add customer message
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')} น.`;
    activeCust.lastTime = timeStr;
    
    activeCust.messages.push({ sender: "customer", text: text });
    renderChatSessions();
    renderChatMessages();
    
    // Trigger Bot thinking indicator
    showBotTyping(true);
    
    // Simulate thinking delay from settings
    const delay = parseInt(document.getElementById('response-delay').value) * 1000;
    setTimeout(() => {
        processBotResponse(text);
    }, delay);
}

// Admin (Manual) send input
function handleAdminSend() {
    const input = document.getElementById('chat-input');
    const text = input.value.trim();
    if (!text) return;
    
    const activeCust = customers.find(c => c.id === activeCustomerId);
    if (!activeCust) return;
    
    activeCust.messages.push({ sender: "bot", text: text });
    input.value = '';
    renderChatSessions();
    renderChatMessages();
}

function showBotTyping(show) {
    const indicator = document.getElementById('chat-typing');
    indicator.style.display = show ? 'flex' : 'none';
    const box = document.getElementById('chat-message-box');
    box.scrollTop = box.scrollHeight;
}

// 6. Bot NLP Response Processor (Mock & Cloudflare)
function processBotResponse(custText) {
    showBotTyping(false);
    
    const activeCust = customers.find(c => c.id === activeCustomerId);
    if (!activeCust) return;
    
    const provider = document.getElementById('model-provider').value;
    
    if (provider === 'cloudflare') {
        // Send request to API endpoint
        fetch('/api/analyze', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt: getSettingsPrompt(custText) })
        })
        .then(res => {
            if (res.ok) return res.json();
            throw new Error("Server error");
        })
        .then(data => {
            // Parse response
            let responseText = data.corrected || data.response || "ขออภัยครับ ระบบประมวลผลปลายทางเกิดความล่าช้า";
            
            // Check if AI generated order response
            if (responseText.includes("[ORDER_CONFIRMED]")) {
                handleOrderGeneration(custText, activeCust);
            } else {
                activeCust.messages.push({ sender: "bot", text: responseText });
                renderChatMessages();
            }
        })
        .catch(err => {
            // Fallback to Mock if API fails
            processMockResponse(custText, activeCust);
        });
    } else {
        processMockResponse(custText, activeCust);
    }
}

function getSettingsPrompt(custText) {
    const promptTemplate = document.getElementById('system-prompt').value;
    const inventoryJson = JSON.stringify(products);
    return `
    System Prompt:
    ${promptTemplate}
    
    Current Inventory:
    ${inventoryJson}
    
    Customer Text:
    "${custText}"
    
    Please answer properly as a JSON object:
    {
      "corrected": "Your reply to the customer"
    }
    `;
}

// Mock Local NLP Rules (Highly intelligent matching for E-commerce)
function processMockResponse(text, activeCust) {
    let lowerText = text.toLowerCase();
    let replyText = "";
    let isOrder = false;
    let orderDetail = null;
    
    // Intercept payment verification queries
    if (lowerText.includes("แจ้งโอน") || lowerText.includes("สลิป") || lowerText.includes("k-") || lowerText.includes("fake-")) {
        const refMatch = text.match(/รหัส\s+([A-Z0-9-]+)/i) || text.match(/([K|FAKE]-[A-Z0-9]+)/i);
        const refNo = refMatch ? refMatch[1] : "K-UNKNOWN";
        
        const pendingOrder = orders.find(o => o.customer === activeCust.name && o.status === "pending_payment");
        
        if (!pendingOrder) {
            activeCust.messages.push({ 
                sender: "bot", 
                text: `ไม่พบยอดคำสั่งซื้อที่รอชำระเงินของคุณในระบบครับ กรุณาพิมพ์สั่งซื้อสินค้าก่อนครับ` 
            });
            renderChatMessages();
            return;
        }

        showBotTyping(true);
        fetch('/api/verify-slip', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ refNo: refNo, expectedAmount: pendingOrder.total })
        })
        .then(res => res.json())
        .then(data => {
            showBotTyping(false);
            if (data.success) {
                pendingOrder.status = "confirmed";
                renderDashboard();
                renderOrdersTable();
                
                activeCust.messages.push({
                    sender: "bot",
                    text: `🎉 *[ตรวจสอบสลิปสำเร็จ]*\nได้รับยอดเงินโอน ฿${data.transaction.amount} บาท (รหัสสลิป: ${data.transaction.refNo}) เรียบร้อยแล้วครับ!\n\nบอท AI ยืนยันยอดโอนสำเร็จ ออเดอร์ของท่านเตรียมพร้อมสำหรับการจัดส่งแล้ว ขอบคุณมากครับ! 🙏`
                });
            } else {
                activeCust.messages.push({
                    sender: "bot",
                    text: `❌ *[สลิปไม่ถูกต้อง]*\nการตรวจสอบล้มเหลว: ${data.error || 'ข้อมูลสลิปไม่ถูกต้อง'}\nกรุณาใช้สลิปโอนเงินที่ถูกต้องแจ้งเข้ามาอีกครั้งครับ`
                });
            }
            renderChatMessages();
        })
        .catch(err => {
            showBotTyping(false);
            activeCust.messages.push({
                sender: "bot",
                text: `⚠️ ระบบตรวจสอบสลิปเกิดข้อผิดพลาด: ${err.message}`
            });
            renderChatMessages();
        });
        return;
    }

    // Find matching products in user query
    let matchedProd = null;
    products.forEach(p => {
        if (lowerText.includes(p.name.substring(0, 5)) || lowerText.includes(p.name.slice(-5)) || lowerText.includes("เสื้อ") && p.id === "P001" || lowerText.includes("เป้") && p.id === "P002" || lowerText.includes("ชาร์จ") && p.id === "P003" || lowerText.includes("แก้ว") && p.id === "P004") {
            matchedProd = p;
        }
    });

    // Rule 1: Order request ("สั่งซื้อ", "ซื้อ", "รับ", "จัดส่ง")
    if (lowerText.includes("สั่งซื้อ") || lowerText.includes("รับชิ้นนี้") || lowerText.includes("ซื้อ") || lowerText.includes("โอน")) {
        if (matchedProd) {
            if (matchedProd.stock > 0) {
                let qty = 1;
                let numMatch = lowerText.match(/\d+/);
                if (numMatch) {
                    qty = parseInt(numMatch[0]);
                }
                
                if (matchedProd.stock >= qty) {
                    isOrder = true;
                    orderDetail = {
                        product: matchedProd.name,
                        qty: qty,
                        total: matchedProd.price * qty,
                        prodId: matchedProd.id
                    };
                    replyText = `บอท AI ได้ทำการสร้างใบสั่งซื้อสินค้าในระบบอัตโนมัติให้แล้วครับคุณ ${activeCust.name} รบกวนชำระเงินและแจ้งสลิปกลับโดยระบุ 'แจ้งโอนสลิป รหัส K-9281' ได้เลยครับ ขอบคุณครับ!`;
                } else {
                    replyText = `ขออภัยครับคุณ ${activeCust.name} สินค้า ${matchedProd.name} ในคลังเหลือเพียง ${matchedProd.stock} ชิ้น ไม่พอสำหรับจำนวนที่สั่งเข้ามาครับ`;
                }
            } else {
                replyText = `ขออภัยเป็นอย่างสูงครับคุณ ${activeCust.name} สินค้า ${matchedProd.name} หมดสต็อกชั่วคราวแล้วครับ`;
            }
        } else {
            replyText = "ต้องการสั่งซื้อสินค้าตัวใดเป็นพิเศษระบุชื่อหรือประเภทสินค้าได้เลยครับ บอท AI พร้อมเปิดออเดอร์ให้ทันทีครับ";
        }
    }
    // Rule 2: Price check ("ราคา", "กี่บาท", "เท่าไหร่")
    else if (lowerText.includes("ราคา") || lowerText.includes("กี่บาท") || lowerText.includes("เท่าไหร่") || lowerText.includes("ราคารวม")) {
        if (matchedProd) {
            replyText = `สินค้า **${matchedProd.name}** ราคาจำหน่ายอยู่ที่ชิ้นละ **฿${matchedProd.price}** บาทครับ ปัจจุบันในระบบเหลือของอยู่ ${matchedProd.stock} ชิ้นพร้อมจัดส่งทันที สนใจรับไปใช้สักชิ้นไหมครับ?`;
        } else {
            replyText = `คุณสามารถสอบถามราคาสินค้าได้โดยแจ้งชื่อสินค้าเข้ามาครับ เช่น "เสื้อยืดราคาเท่าไหร่" หรือ "แก้วน้ำราคาเท่าไหร่" ครับ`;
        }
    }
    // Rule 3: Check stock / availability ("มีของ", "สต็อก", "เหลือ")
    else if (lowerText.includes("สต็อก") || lowerText.includes("มีของไหม") || lowerText.includes("เหลือกี่")) {
        if (matchedProd) {
            replyText = `สินค้า **${matchedProd.name}** ในคลังมีพร้อมจัดส่งจำนวน **${matchedProd.stock}** ชิ้นครับ จัดส่งด่วนรับของใน 1-2 วันครับ`;
        } else {
            replyText = `มีสินค้าพร้อมส่งหลากหลายรายการครับ สนใจรายการใดเป็นพิเศษสามารถระบุข้อมูลให้บอทตรวจสอบสต็อกได้เลยครับ`;
        }
    }
    // Rule 4: Promotion inquiry ("โปรโมชั่น", "โปร", "ลดราคา", "คูปอง")
    else if (lowerText.includes("โปร") || lowerText.includes("ลด") || lowerText.includes("คูปอง") || lowerText.includes("แถม")) {
        replyText = `โปรโมชั่นวันนี้พิเศษสุดสำหรับคุณ ${activeCust.name}! ซื้อสินค้าตัวใดก็ได้ครบ 1,000 บาทขึ้นไป จัดส่งพัสดุด่วนฟรีทันทีครับ นอกจากนี้หากสั่งสินค้าชิ้นแรก รับสิทธิ์ลดหย่อน 5% คูปองต้อนรับเปิดใช้งานบอทครับ!`;
    }
    // Rule 5: Recommending products / list ("แนะนำ", "ขายอะไร", "มีของ")
    else if (lowerText.includes("แนะนำ") || lowerText.includes("ขายอะไร") || lowerText.includes("สินค้าทั้งหมด")) {
        let prodList = products.map(p => `• ${p.icon} ${p.name} ราคา ฿${p.price} (สต็อก: ${p.stock})`).join("\n");
        replyText = `รายการสินค้าทั้งหมดของร้านเราที่ AI พร้อมรับออเดอร์มีดังนี้ครับ:\n\n${prodList}\n\nต้องการรับชิ้นไหนแจ้งบอท AI ได้เลยครับ!`;
    }
    // Default reply
    else {
        replyText = `สวัสดีครับคุณ ${activeCust.name} บอทผู้ช่วยอัจฉริยะกองสุขได้รับข้อความเรียบร้อยครับ ปัจจุบันเรามีสินค้าแนะนำ เช่น เสื้อยืด Premium Cotton, กระเป๋าเป้กันน้ำ, แท่นชาร์จไร้สาย และ แก้วน้ำเก็บอุณหภูมิ สามารถระบุถามข้อมูลเพิ่มเติมหรือสั่งซื้อได้โดยตรงทางช่องแชทนี้เลยครับ`;
    }

    // Process order if triggered
    if (isOrder && orderDetail) {
        // Decrease inventory stock
        const prod = products.find(p => p.id === orderDetail.prodId);
        if (prod) {
            prod.stock -= orderDetail.qty;
        }
        
        // Generate new order
        const randId = "ORD-" + Math.floor(1000 + Math.random() * 9000);
        const now = new Date();
        const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')} น.`;
        
        const newOrder = {
            id: randId,
            customer: activeCust.name,
            product: orderDetail.product,
            qty: orderDetail.qty,
            total: orderDetail.total,
            status: "pending_payment",
            time: timeStr
        };
        orders.unshift(newOrder); // Add to beginning
        
        // Add special message bubble containing order details card
        activeCust.messages.push({
            sender: "bot",
            text: replyText,
            isOrderCard: true,
            orderDetail: orderDetail
        });
    } else {
        activeCust.messages.push({ sender: "bot", text: replyText });
    }
    
    renderChatMessages();
    renderChatSessions();
}

// Fallback order generation for live API mode
function handleOrderGeneration(custText, activeCust) {
    // Highly simplified order generator based on message context
    let matchedProd = products[0]; // fallback default
    products.forEach(p => {
        if (custText.includes(p.name.substring(0, 5)) || custText.includes("เสื้อ") && p.id === "P001" || custText.includes("เป้") && p.id === "P002" || custText.includes("ชาร์จ") && p.id === "P003" || custText.includes("แก้ว") && p.id === "P004") {
            matchedProd = p;
        }
    });
    
    if (matchedProd.stock > 0) {
        matchedProd.stock -= 1;
        const randId = "ORD-" + Math.floor(1000 + Math.random() * 9000);
        const now = new Date();
        const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')} น.`;
        
        orders.unshift({
            id: randId,
            customer: activeCust.name,
            product: matchedProd.name,
            qty: 1,
            total: matchedProd.price,
            status: "confirmed",
            time: timeStr
        });
        
        activeCust.messages.push({
            sender: "bot",
            text: `สั่งซื้อเสร็จสิ้นเรียบร้อยแล้วค่ะ ข้อมูลออเดอร์ถูกนำเข้าระบบคลังสินค้าแล้วค่ะ!`,
            isOrderCard: true,
            orderDetail: {
                product: matchedProd.name,
                qty: 1,
                total: matchedProd.price
            }
        });
    } else {
        activeCust.messages.push({ sender: "bot", text: "ขออภัยค่ะ สินค้าหมดชั่วคราวแล้วค่ะ" });
    }
    
    renderChatMessages();
    renderChatSessions();
}

// 7. Render Inventory Table Tab
function renderInventoryTable() {
    const tbody = document.getElementById('inventory-table-body');
    tbody.innerHTML = '';
    
    products.forEach(p => {
        const stockClass = p.stock > 5 ? 'in-stock' : 'low-stock';
        const stockLabel = p.stock > 5 ? 'มีของพร้อมส่ง' : 'สินค้าในคลังน้อย';
        
        const row = `
            <tr>
                <td style="font-family: monospace; font-weight:700;">${p.id}</td>
                <td>
                    <div class="product-item-cell">
                        <div class="product-thumb">${p.icon}</div>
                        <div class="product-name">${p.name}</div>
                    </div>
                </td>
                <td style="font-weight: 600; color: var(--primary);">฿${p.price.toLocaleString()}</td>
                <td style="font-weight: 700;">${p.stock} ชิ้น</td>
                <td><span class="badge-stock ${stockClass}">${stockLabel}</span></td>
                <td>
                    <button class="btn-edit-stock" onclick="adjustStock('${p.id}')">✏️ ปรับสต็อก</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

function adjustStock(prodId) {
    const p = products.find(p => p.id === prodId);
    if (!p) return;
    
    const newStockStr = prompt(`กรุณาระบุจำนวนสต็อกใหม่ของ ${p.name}:`, p.stock);
    if (newStockStr === null) return;
    
    const newStock = parseInt(newStockStr);
    if (isNaN(newStock) || newStock < 0) {
        alert("กรุณาระบุตัวเลขที่มีค่าตั้งแต่ 0 ขึ้นไป");
        return;
    }
    
    p.stock = newStock;
    renderInventoryTable();
}

function addNewProduct() {
    const name = prompt("ระบุชื่อสินค้าใหม่:");
    if (!name) return;
    const priceStr = prompt("ระบุราคาสินค้า (บาท):");
    const price = parseInt(priceStr);
    if (isNaN(price) || price <= 0) {
        alert("ราคาไม่ถูกต้อง");
        return;
    }
    const stockStr = prompt("ระบุจำนวนสต็อกสินค้าเริ่มต้น:");
    const stock = parseInt(stockStr);
    if (isNaN(stock) || stock < 0) {
        alert("สต็อกไม่ถูกต้อง");
        return;
    }
    
    const newId = "P" + (products.length + 1).toString().padStart(3, '0');
    
    products.push({
        id: newId,
        name: name,
        price: price,
        stock: stock,
        icon: "📦"
    });
    
    renderInventoryTable();
}

// 8. Render Orders Table Tab
function renderOrdersTable() {
    const tbody = document.getElementById('orders-table-body');
    tbody.innerHTML = '';
    
    orders.forEach(o => {
        const statusClass = o.status === 'confirmed' ? 'confirmed' : 'pending';
        const statusText = o.status === 'confirmed' ? 'ชำระเงินเรียบร้อย' : 'รอการชำระเงิน';
        
        const row = `
            <tr>
                <td style="font-family: monospace; font-weight:700; color:var(--secondary);">${o.id}</td>
                <td style="font-weight: 600;">${o.customer}</td>
                <td>${o.product}</td>
                <td style="font-weight: 700;">${o.qty}</td>
                <td style="font-weight: 700; color: var(--primary);">฿${o.total.toLocaleString()}</td>
                <td><span class="badge-status ${statusClass}">${statusText}</span></td>
                <td style="color: var(--text-muted); font-size: 0.85rem;">${o.time}</td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

// 9. API Configuration Toggle
function toggleApiConfig() {
    const provider = document.getElementById('model-provider').value;
    const apiKeyGroup = document.getElementById('api-key-group');
    apiKeyGroup.style.display = provider === 'cloudflare' ? 'block' : 'none';
}

// Save Settings
function saveSettings() {
    alert("บันทึกการตั้งค่าระบบตอบรับ AI สำเร็จเรียบร้อยแล้ว!");
}

// 📎 handle slip upload image logic
function handleSlipUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    // Check file type
    if (!file.type.startsWith('image/')) {
        alert('กรุณาเลือกไฟล์รูปภาพที่ถูกต้อง');
        return;
    }

    const activeCust = customers.find(c => c.id === activeCustomerId);
    if (!activeCust) return;

    // Find if customer has any pending order
    const pendingOrder = orders.find(o => o.customer === activeCust.name && o.status === "pending_payment");
    if (!pendingOrder) {
        alert('ไม่พบออเดอร์ที่รอชำระเงินของลูกค้าท่านนี้ กรุณาสร้างออเดอร์ก่อนส่งสลิปครับ');
        return;
    }

    // Convert file to Base64
    const reader = new FileReader();
    reader.onload = function(e) {
        const base64Data = e.target.result; // Data URL containing base64 string

        // Add customer message showing image uploaded
        activeCust.messages.push({
            sender: "customer",
            text: `📷 [ส่งรูปภาพสลิปโอนเงิน]`
        });
        renderChatMessages();

        // Show typing indicator
        showBotTyping(true);

        // Send to backend verify-slip-image
        fetch('/api/verify-slip-image', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                image: base64Data, 
                expectedAmount: pendingOrder.total 
            })
        })
        .then(res => {
            if (!res.ok) {
                throw new Error("HTTP error " + res.status);
            }
            return res.json();
        })
        .then(data => {
            showBotTyping(false);
            if (data.success && data.transaction) {
                const tx = data.transaction;
                
                // Process verify slip backend status update
                pendingOrder.status = "confirmed";
                renderDashboard();
                renderOrdersTable();

                activeCust.messages.push({
                    sender: "bot",
                    text: `🎉 *[AI OCR ตรวจสอบสลิปสำเร็จ]*\n\nถอดรหัสภาพสลิปสำเร็จ! ได้รับเงินโอนจำนวน ฿${tx.amount} บาท (เลขที่อ้างอิง: ${tx.refNo}) เมื่อเวลา ${tx.time || 'ไม่ระบุ'}\n\nระบบอนุมัติออเดอร์ ${pendingOrder.id} เป็น [ชำระเงินเรียบร้อย] แล้วครับ! เตรียมการจัดส่งทันที 🚚`
                });
            } else {
                activeCust.messages.push({
                    sender: "bot",
                    text: `❌ *[AI OCR ตรวจสอบล้มเหลว]*\n\nการถอดข้อมูลภาพผิดพลาด: ${data.error || 'ไฟล์ภาพไม่ใช่สลิปโอนเงินที่ถูกต้อง'}\nกรุณาส่งไฟล์สลิปจริงหรือพิมพ์คีย์แจ้งเลขสลิปอีกครั้งครับ`
                });
            }
            renderChatMessages();
        })
        .catch(err => {
            showBotTyping(false);
            console.error("verify-slip-image failed, falling back to mock OCR:", err);
            
            // Offline/Simulation Fallback
            setTimeout(() => {
                const mockRef = "K-" + Math.floor(100000 + Math.random() * 900000);
                pendingOrder.status = "confirmed";
                renderDashboard();
                renderOrdersTable();

                activeCust.messages.push({
                    sender: "bot",
                    text: `⚠️ *[API เกินขีดจำกัด - ทำงานโหมดจำลองออฟไลน์]*\n\nสแกนภาพสลิปโอนเงินผ่านระบบจำลองออฟไลน์สำเร็จ! ตรวจพบสลิปธนาคาร ยอดเงิน ฿${pendingOrder.total} บาท (จำลองรหัสสลิป: ${mockRef})\n\nบอท AI ยืนยันยอดโอนสำเร็จและเปลี่ยนสถานะออเดอร์ ${pendingOrder.id} เป็น [ชำระเงินเรียบร้อย] แล้วครับ!`
                });
                renderChatMessages();
            }, 1500);
        });
    };
    reader.readAsDataURL(file);
}

// 10. Initialization on Load
window.onload = function() {
    renderDashboard();
    // Default initial sidebar setup
    document.querySelector('.menu-item').classList.add('active');
};

