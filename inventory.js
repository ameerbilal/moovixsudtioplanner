const equipmentType = document.getElementById('equipmentType');
const equipmentName = document.getElementById('equipmentName');
const equipmentImage = document.getElementById('equipmentImage');
const inventoryList = document.getElementById('inventoryList');

let inventory = JSON.parse(localStorage.getItem('inventory')) || [];

function renderInventory() {
    inventoryList.innerHTML = '';
    inventory.forEach(item => {
        const li = document.createElement('li');
        li.innerHTML = `<strong>${item.name}</strong> (${item.type}) ${item.image ? `<img src="${item.image}" width="50">` : ''}`;
        inventoryList.appendChild(li);
    });
}

document.getElementById('addEquipment').addEventListener('click', () => {
    const newItem = {
        type: equipmentType.value,
        name: equipmentName.value,
        image: equipmentImage.value
    };
    inventory.push(newItem);
    localStorage.setItem('inventory', JSON.stringify(inventory));
    renderInventory();
    equipmentName.value = '';
    equipmentImage.value = '';
});

renderInventory();
