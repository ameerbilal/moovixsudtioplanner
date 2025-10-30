// script.js

// 🔑 دالة لحفظ البيانات في Local Storage
function saveToStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// 📖 دالة لجلب البيانات من Local Storage
function loadFromStorage(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
}

// 🛠️ تهيئة البيانات الأساسية عند التحميل
let orders = loadFromStorage('moovixOrders');
let inventory = loadFromStorage('moovixInventory');

// ----------------------------------------------------
// I. وظائف صفحة المستودع (inventory.html)
// ----------------------------------------------------

const inventoryModalOverlay = document.getElementById('inventory-modal-overlay');
const openModalBtn = document.getElementById('open-modal-btn');
const inventoryListDiv = document.getElementById('inventory-list');
const itemAddForm = document.getElementById('item-add-form');

if (openModalBtn) {
    // فتح النافذة المنبثقة
    openModalBtn.onclick = () => {
        inventoryModalOverlay.classList.add('active');
    };
    // إغلاق النافذة المنبثقة عند الضغط خارجها
    inventoryModalOverlay.onclick = (e) => {
        if (e.target === inventoryModalOverlay) {
            inventoryModalOverlay.classList.remove('active');
        }
    };
}

// دالة لإظهار حقول مختلفة حسب نوع المعدة
function showItemForm(category) {
    const cameraTypeField = document.getElementById('camera-type-field');
    if (category === 'camera') {
        cameraTypeField.style.display = 'block';
    } else {
        cameraTypeField.style.display = 'none';
    }
}

// إضافة معدة جديدة للمستودع
if (itemAddForm) {
    itemAddForm.onsubmit = (e) => {
        e.preventDefault();
        
        const category = document.getElementById('itemCategory').value;
        const name = document.getElementById('itemName').value;
        const model = document.getElementById('cameraModel').value || '';
        // ملاحظة: لا يمكن تخزين ملف الصورة مباشرةً في Local Storage.
        // سنستخدم الاسم فقط أو Placeholder.
        const imagePlaceholder = 'placeholder.jpg'; 
        
        if (!category) {
            alert('الرجاء اختيار تصنيف المعدة.');
            return;
        }

        const newItem = {
            id: Date.now(),
            category: category,
            name: name,
            model: model,
            image: imagePlaceholder // في موقع فعلي تستخدم مسار الصورة بعد تحميلها للسيرفر
        };

        inventory.push(newItem);
        saveToStorage('moovixInventory', inventory);
        alert(`تم إضافة: ${name} إلى المستودع!`);
        
        itemAddForm.reset();
        inventoryModalOverlay.classList.remove('active');
        renderInventoryList();
    };
}

// عرض قائمة المستودع
function renderInventoryList() {
    if (!inventoryListDiv) return;

    inventoryListDiv.innerHTML = ''; // تفريغ القائمة
    
    const categories = {
        'camera': 'الكاميرات 📸',
        'lighting': 'الإضاءة 💡',
        'mic': 'المايكروفونات 🎤',
        'other': 'معدات أخرى ⚙️'
    };

    // تجميع وعرض حسب الفئة
    for (const catKey in categories) {
        const items = inventory.filter(item => item.category === catKey);
        if (items.length > 0) {
            const heading = document.createElement('h3');
            heading.style.marginTop = '20px';
            heading.style.borderBottom = '1px solid #ddd';
            heading.style.paddingBottom = '5px';
            heading.textContent = categories[catKey];
            inventoryListDiv.appendChild(heading);

            items.forEach(item => {
                const itemDiv = document.createElement('div');
                itemDiv.className = 'inventory-item';
                
                const img = document.createElement('img');
                img.src = item.image; 
                img.alt = item.name;
                
                const nameH4 = document.createElement('h4');
                nameH4.textContent = item.name;
                
                const modelP = document.createElement('p');
                modelP.textContent = item.model ? `النوع: ${item.model}` : '';

                itemDiv.append(img, nameH4, modelP);
                inventoryListDiv.appendChild(itemDiv);
            });
        }
    }
}


// ----------------------------------------------------
// II. وظائف الصفحة الرئيسية (index.html)
// ----------------------------------------------------

const newOrderForm = document.getElementById('new-order-form');
const currentOrdersList = document.getElementById('current-orders-list');
const cameraSelect = document.getElementById('cameraType');
const lightingSelect = document.getElementById('lightingType');
const otherGearSelect = document.getElementById('otherGear');


// ملء القوائم المنسدلة بالمعدات من المستودع
function populateInventorySelects() {
    if (!cameraSelect) return; 

    // مسح الخيارات الحالية
    cameraSelect.innerHTML = '<option value="">-- اختر الكاميرا --</option>';
    lightingSelect.innerHTML = '<option value="">-- اختر الإضاءة --</option>';
    otherGearSelect.innerHTML = '<option value="">-- اختر معدات إضافية --</option>';

    inventory.forEach(item => {
        const option = document.createElement('option');
        option.value = item.name;
        option.textContent = item.name;

        if (item.category === 'camera') {
            cameraSelect.appendChild(option.cloneNode(true));
        } else if (item.category === 'lighting') {
            lightingSelect.appendChild(option.cloneNode(true));
        } else if (item.category === 'other' || item.category === 'mic') {
            otherGearSelect.appendChild(option.cloneNode(true));
        }
    });
}

// إضافة طلب جديد
if (newOrderForm) {
    newOrderForm.onsubmit = (e) => {
        e.preventDefault();

        const newOrder = {
            id: Date.now(),
            customerName: document.getElementById('customerName').value,
            phoneNumber: '+962' + document.getElementById('phoneNumber').value,
            orderType: document.getElementById('orderType').value,
            shootDate: document.getElementById('shootDate').value,
            startTime: document.getElementById('startTime').value,
            endTime: document.getElementById('endTime').value,
            camera: document.getElementById('cameraType').value,
            lighting: document.getElementById('lightingType').value,
            otherGear: document.getElementById('otherGear').value,
            photographer: document.getElementById('photographerName').value,
            status: 'current' // الحالة الأولية
        };

        orders.push(newOrder);
        saveToStorage('moovixOrders', orders);
        alert(`تم إضافة طلب ${newOrder.customerName} بنجاح!`);
        
        newOrderForm.reset();
        renderOrderLists(); // تحديث قائمة الطلبات
    };
}

// عرض الطلبات الحالية والمنتهية
function renderOrderLists() {
    if (!currentOrdersList && !document.getElementById('history-orders-list')) return;

    // تصفية الطلبات
    const currentOrders = orders.filter(o => o.status === 'current');
    const historyOrders = orders.filter(o => o.status === 'history');
    
    // 1. عرض الطلبات الحالية (في index.html)
    if (currentOrdersList) {
        currentOrdersList.innerHTML = '';
        if (currentOrders.length === 0) {
            currentOrdersList.innerHTML = '<p>لا توجد طلبات تصوير حالية.</p>';
        }
        currentOrders.forEach(order => {
            currentOrdersList.appendChild(createOrderListItem(order, true));
        });
    }

    // 2. عرض الطلبات السابقة (في history.html)
    const historyOrdersList = document.getElementById('history-orders-list');
    if (historyOrdersList) {
        historyOrdersList.innerHTML = '';
        if (historyOrders.length === 0) {
            historyOrdersList.innerHTML = '<p>لا توجد طلبات سابقة مُكتملة.</p>';
        }
        historyOrders.forEach(order => {
            historyOrdersList.appendChild(createOrderListItem(order, false));
        });
    }
}

// بناء عنصر قائمة طلب مفرد
function createOrderListItem(order, isCurrent) {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'order-list-item';

    const detailsDiv = document.createElement('div');
    detailsDiv.innerHTML = `
        <h4>${order.customerName} (${order.orderType})</h4>
        <p>التاريخ: ${order.shootDate} | الوقت: ${order.startTime} - ${order.endTime}</p>
        <p>المصور: ${order.photographer} | الكاميرا: ${order.camera}</p>
    `;

    itemDiv.appendChild(detailsDiv);

    // إضافة زر نقل إلى التاريخ في قائمة الطلبات الحالية فقط
    if (isCurrent) {
        const finishBtn = document.createElement('button');
        finishBtn.textContent = 'إنهاء الجلسة';
        finishBtn.className = 'btn-primary';
        finishBtn.style.width = 'auto';
        finishBtn.style.marginTop = '0';
        finishBtn.style.backgroundColor = '#2ECC40'; // لون أخضر للإتمام
        finishBtn.style.padding = '8px 15px';
        finishBtn.onclick = () => moveToHistory(order.id);
        itemDiv.appendChild(finishBtn);
    } else {
        // علامة مكتملة للطلبات السابقة
        const finishedSpan = document.createElement('span');
        finishedSpan.textContent = '**مُكتمل**';
        finishedSpan.style.color = '#2ECC40';
        finishedSpan.style.fontWeight = 'bold';
        itemDiv.appendChild(finishedSpan);
    }

    return itemDiv;
}

// دالة لنقل الطلب إلى سجل الطلبات السابقة
function moveToHistory(orderId) {
    const orderIndex = orders.findIndex(o => o.id === orderId);
    if (orderIndex !== -1) {
        orders[orderIndex].status = 'history';
        saveToStorage('moovixOrders', orders);
        alert('تم نقل الطلب إلى سجل الطلبات السابقة.');
        renderOrderLists(); // تحديث القوائم على جميع الصفحات ذات الصلة
    }
}

// 🚀 تنفيذ الوظائف عند تحميل كل صفحة
document.addEventListener('DOMContentLoaded', () => {
    // تشغيل وظائف المستودع إذا كنا على صفحة المستودع
    if (document.body.classList.contains('inventory-page') || document.getElementById('inventory-list')) {
        renderInventoryList();
        if (typeof showItemForm === 'function') { // للتأكد من وجود الدالة في scope
             showItemForm(document.getElementById('itemCategory').value);
        }
    }

    // تشغيل وظائف الطلبات إذا كنا على الصفحة الرئيسية أو صفحة السجل
    if (newOrderForm || currentOrdersList || document.getElementById('history-orders-list')) {
        populateInventorySelects();
        renderOrderLists();
    }
});

// أضف class="inventory-page" إلى body في ملف inventory.html للمساعدة في تحديد الصفحة
// أضف class="history-page" إلى body في ملف history.html للمساعدة في تحديد الصفحة