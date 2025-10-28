const customers = [
    {
            id: 'KH-AAA0001',
            name: 'Nguyễn Âu Gia Hải',
            email: 'hhainguyen_skibidi@email.com',
            phone: '0901234567',
            status: 'Hoạt động'
        },
        {
            id: 'KH-AAA0002',
            name: 'Nguyễn Quốc Tuấn',
            email: 'shinowa_toilet1337@email.com',
            phone: '0987654321',
            status: 'Đã khóa'
        },
        {
            id: 'KH-AAA0003',
            name: 'Miyo Sasaki',
            email: 'A_Whisker_Away@email.com',
            phone: '0123123123',
            status: 'Hoạt động'
        },
        {
            id: 'KH-AAA0004',
            name: 'Huyền Chom',
            email: 'chomchom_totite@email.com',
            phone: '0727727727',
            status: 'Hoạt động'
        },
        {
            id: 'KH-AAA0004',
            name: 'Pi Pi Pi',
            email: 'pikhongbel@email.com',
            phone: '0333666999',
            status: 'Hoạt động'
        }
];

function renderTable () {
    const tableBody = document.getElementById('customer-table-body');
    tableBody.innerHTML = ''; // Empty the content

    customers.forEach(customer => {
        const isLocked = customer.status === 'Đã khóa';
        const row = `
        <tr>
            <td class = "tr-header">${customer.id}</td>
            <td>${customer.name}</td>
            <td>${customer.email}</td>
            <td>${customer.phone}</td>
            <td>${customer.status}</td>
            <td>
                <div class="action-buttons">
                    <a href="#" class="btn">Reset Mật khẩu</a>
                    <a href="#" class="btn">${isLocked ? 'Mở khóa' : 'Khóa'}</a>
                </div>
            </td>
        </tr>
        `;
        tableBody.innerHTML = tableBody.innerHTML + row;
    });

}

window.onload = renderTable;