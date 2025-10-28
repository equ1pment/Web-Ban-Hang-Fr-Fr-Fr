let importings = [
    {
        id: "AAA0000000001",
        typeid: "LSP-003",
        type: "Linh kiện máy tính",
        typee: "CPU",
        brand: "Intel",
        name: "i7-10700KF",
        quantity: 25,
        importprice: 8890000,
        importdate: "2025-10-27"
    },

    {
        id: "AAA0000000002",
        typeid: "LSP-003",
        type: "Linh kiện máy tính",
        typee: "GPU",
        brand: "NVIDIA",
        name: "Gigabyte RTX 3080 GAMING OC 10G (rev 2.0)",
        quantity: 10,
        importprice: 20990000,
        importdate: "2025-10-27"
    },

    {
        id: "AAA0000000003",
        typeid: "LSP-003",
        type: "Linh kiện máy tính",
        typee: "GPU",
        brand: "AMD",
        name: "Asus Radeon RX 7900 XT TUF GAMING OC 20G",
        quantity: 5,
        importprice: 34990000,
        importdate: "2025-10-27"
    },

    {
        id: "AAA0000000004",
        typeid: "LSP-002",
        type: "Laptop",
        typee: "Laptop Gaming",
        brand: "MSI",
        name: "Laptop MSI Gaming Katana AI B8VE-402VN",
        quantity: 15,
        importprice: 24990000,
        importdate: "2025-10-25"
    }
];

function renderTable () {
    const tableBody = document.getElementById('import-table-body');
    tableBody.innerHTML = '';

    importings.forEach (item => {
        const row = `
        <tr>
            <td><input type="radio" name="select-item" value="${item.id}"></td>
            <td class="tr-header">${item.id}</td>
            <td>${item.type}</td>
            <td>${item.typee}</td>
            <td>${item.brand}</td>
            <td>${item.name}</td>
            <td>${item.quantity}</td>
            <td>${item.importprice.toLocaleString('vi-VN')} VNĐ</td>
            <td>${item.importdate}</td>
        </tr>
        `;
        tableBody.innerHTML = tableBody.innerHTML + row;
    });
}

document.addEventListener('DOMContentLoaded', () => {
    // Rendering table
    renderTable();

    // Get modal elements
    const addModal = document.getElementById('add-modal');
    const editModal = document.getElementById('edit-modal');
    const deleteModal = document.getElementById('delete-modal');

    const addBtn = document.getElementById('add-btn');
    const editBtn = document.getElementById('edit-btn');
    const deleteBtn = document.getElementById('delete-btn');

    const closeBtns = document.querySelectorAll('.close-btn');

    // Open modal function
    const openModal = (modal) => modal.classList.remove('hidden');
    // Close modal function
    const closeModal = (modal) => modal.classList.add('hidden');

    // Open type of modal that being clicked
    addBtn.addEventListener('click', () => openModal(addModal));

    editBtn.addEventListener('click', () => {
        const selectedId = document.querySelector('input[name="select-item"]:checked');
        if (!selectedId) {
            alert("Vui lòng chọn một phiếu nhập để sửa!");
            return;
        }
        const itemToEdit = importings.find(item => item.id === selectedId.value);
        
        // Edit form inputs
        const editForm = document.getElementById('edit-form');
        editForm.elements['id'].value = itemToEdit.id;
        editForm.elements['type'].value = itemToEdit.type;
        editForm.elements['typee'].value = itemToEdit.typee;
        editForm.elements['brand'].value = itemToEdit.brand;
        editForm.elements['name'].value = itemToEdit.name;
        editForm.elements['quantity'].value = itemToEdit.quantity;
        editForm.elements['importprice'].value = itemToEdit.importprice;
        editForm.elements['importdate'].value = itemToEdit.importdate;

        openModal(editModal);
    });

    deleteBtn.addEventListener('click', () => {
        const selectedId = document.querySelector('input[name="select-item"]:checked');
        if (!selectedId) {
            alert("Vui lòng chọn một phiếu nhập để xóa!");
            return;
        }
        openModal(deleteModal);
    });

    // Close modal when press 'X'
    closeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            closeModal(e.target.closest('.modal'));
        });
    });

    // Close modal when click outside
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target);
        }
    });

    // Add form logic
    const addForm = document.getElementById('add-form');
    addForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const newId = "AAA" + String(Date.now()).slice(-10); // Tạo ID mới tự động
        const newItem = {
            id: newId,
            type: addForm.elements['type'].value,
            typee: addForm.elements['typee'].value,
            brand: addForm.elements['brand'].value,
            name: addForm.elements['name'].value,
            quantity: parseInt(addForm.elements['quantity'].value),
            importprice: parseInt(addForm.elements['importprice'].value),
            importdate: addForm.elements['importdate'].value,
        };
        importings.push(newItem);
        renderTable();
        closeModal(addModal);
        addForm.reset();
    });

    // Edit form logic
    const editForm = document.getElementById('edit-form');
    editForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const itemId = editForm.elements['id'].value;
        const itemIndex = importings.findIndex(item => item.id === itemId);

        if (itemIndex > -1) {
            importings[itemIndex] = {
                id: itemId,
                type: editForm.elements['type'].value,
                typee: editForm.elements['typee'].value,
                brand: editForm.elements['brand'].value,
                name: editForm.elements['name'].value,
                quantity: parseInt(editForm.elements['quantity'].value),
                importprice: parseInt(editForm.elements['importprice'].value),
                importdate: editForm.elements['importdate'].value,
            };
        }
        renderTable();
        closeModal(editModal);
    });

    // Deletion confirm
    const confirmDeleteBtn = document.getElementById('confirm-delete-btn');
    confirmDeleteBtn.addEventListener('click', () => {
        const selectedId = document.querySelector('input[name="select-item"]:checked').value;
        importings = importings.filter(item => item.id !== selectedId);
        renderTable();
        closeModal(deleteModal);
    });

    const cancelDeleteBtn = document.getElementById('cancel-delete-btn');
    cancelDeleteBtn.addEventListener('click', () => closeModal(deleteModal));
});