const add = document.querySelector('#btn-add');
add.addEventListener('click', (event) => {
    event.preventDefault()
    const value = document.getElementById('newItem').value;

    if (!value.trim()) {
        console.log('Campo vazio , digite um valor valido ')
    } else {
        const listGroup = document.getElementById('list-group');
        const newItem = document.createElement('div');
        newItem.classList.add('list-item');
        newItem.innerHTML = `
        <label class="container-checkbox">
            <input type="checkbox">
            <span class="checkmark"></span>
            <span class="text-item">${value}</span>
        </label>

        <button class="btn-delete">
            <img src="/assets/icons/trash.svg" alt="Ícone de Lixeira">
        </button>
    `;
        listGroup.appendChild(newItem);
        document.getElementById('newItem').value = "";
    }
})

const list = document.querySelector('#list-group');
const alertBox = document.querySelector('#alert');

list.addEventListener('click', (event) => {
    const element = event.target;

    const btnDelete = element.closest('.btn-delete');
    if (btnDelete) {
        const itemToRemove = btnDelete.closest('.list-item');
        itemToRemove.remove();

        alertBox.classList.remove('hide');
        setTimeout(() => {
            alertBox.classList.add('hide');
        }, 2000);
        return;
    }


    if (element.type === 'checkbox') {
        const item = element.closest('.list-item');
        const textItem = item.querySelector('.text-item');

        textItem.classList.toggle('done');
    }
});