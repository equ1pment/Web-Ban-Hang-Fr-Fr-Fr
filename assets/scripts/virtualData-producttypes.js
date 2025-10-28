// Virtual data, yet to be taken from backend.

// Product types

let productTypes = [
    {
        id: 'LSP001',
        name: 'Máy tính bàn',
        status: 'Hoạt động',
        src: '../assets/images/computer.png'
    },
    {
        id: 'LSP002',
        name: 'Laptop',
        status: 'Hoạt động',
        src: '../assets/images/laptop.png'
    },
    {
        id: 'LSP003',
        name: 'Linh kiện máy tính',
        status: 'Hoạt động',
        src: '../assets/images/motherboard.png'
    },
    {
        id: 'LSP004',
        name: 'Phụ kiện máy tính',
        status: 'Hoạt động',
        src: '../assets/images/keyboard-and-mouse.png'
    },
    {
        id: 'LSP005',
        name: 'Ghế - Bàn',
        status: 'Hoạt động',
        src: '../assets/images/gaming-chair.png'
    },
    {
        id: 'LSP005',
        name: 'Phần mềm',
        status: 'Hoạt động',
        src: '../assets/images/coding.png'
    }
];

function renderProductTypesCard () {
    const container = document.getElementById('product-type-container');
    container.innerHTML = '';

    productTypes.forEach (pType => {
        const row = `
        <article class="card">
            <img src="${pType.src}" alt="">
            <h3>${pType.name}</h3>
        </article>
        `;
        container.innerHTML = container.innerHTML + row;
    });
}

window.onload = renderProductTypesCard;