let orders = JSON.parse(localStorage.getItem('orders')) || [];
const completedOrders = document.getElementById('completedOrders');

function renderCompleted() {
    completedOrders.innerHTML = '';
    const now = new Date();
    orders.forEach(order => {
        const end = new Date(`${order.shootDate}T${order.endTime}`);
        if(end < now) {
            const li = document.createElement('li');
            li.textContent = `${order.customerName} - ${order.orderType} - ${order.shootDate} - ${order.startTime} إلى ${order.endTime}`;
            completedOrders.appendChild(li);
        }
    });
}

renderCompleted();
