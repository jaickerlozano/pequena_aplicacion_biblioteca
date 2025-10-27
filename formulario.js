import { addBookToLibrary } from "./ejercicios.js";

export function createForm() {
    const addBookButton = document.getElementById('addBookButton');

    // 🧱 Contenedor principal
    const divForm = document.createElement('div');
    divForm.classList.add('divContainer');
    addBookButton.after(divForm);

    // 🧾 Formulario
    const form = document.createElement('form');
    form.classList.add('form');
    form.method = 'post';
    divForm.appendChild(form);

    // 🧩 Helper: crear inputs con su label
    const createLabeledInput = ({ labelText, type, name, placeholder, required = false }) => {
        const label = Object.assign(document.createElement('label'), {
            htmlFor: name,
            textContent: labelText
        });

        const input = Object.assign(document.createElement('input'), {
            type,
            name,
            id: name,
            placeholder,
            required
        });

        form.append(label, input);
        return input;
    };

    // 📚 Campos principales
    const inputTitle = createLabeledInput({
        labelText: 'Título',
        type: 'text',
        name: 'title',
        placeholder: 'Ingrese el título',
        required: true
    });

    const inputAuthor = createLabeledInput({
        labelText: 'Autor',
        type: 'text',
        name: 'author',
        placeholder: 'Ingrese el autor',
        required: true
    });

    const inputPages = createLabeledInput({
        labelText: 'Páginas',
        type: 'number',
        name: 'pages',
        placeholder: 'Ingrese el número de páginas',
        required: true
    });

    // 🟢 Radios de disponibilidad
    const disponibilidadGroup = document.createElement('div');
    disponibilidadGroup.classList.add('radio-group');
    disponibilidadGroup.innerHTML = `<span>Disponibilidad:</span>`;

    ['Sí', 'No'].forEach((text, i) => {
        const value = i === 0 ? 'si' : 'no';
        const id = `disponible-${value}`;
        disponibilidadGroup.innerHTML += `
            <input type="radio" id="${id}" name="disponible" value="${value}" required>
            <label for="${id}">${text}</label>
        `;
    });

    form.appendChild(disponibilidadGroup);

    // 🟡 Botones del formulario
    const createButton = (text, type = 'button', id = '', onClick = null) => {
        const button = Object.assign(document.createElement('button'), {
            textContent: text,
            type,
            id,
            className: 'button'
        });
        if (onClick) button.addEventListener('click', onClick);
        return button;
    };

    const containerButtons = document.createElement('div');
    containerButtons.classList.add('containerButtons');
    const buttonEnviarForm = createButton('Agregar', 'submit', 'agregar');
    const buttonCerrar = createButton('Cerrar', 'button', 'cerrar', () => divForm.remove());
    containerButtons.append(buttonEnviarForm, buttonCerrar);
    form.appendChild(containerButtons);

    // 📝 Mensaje de confirmación
    const mensaje = document.createElement('p');
    mensaje.classList.add('mensaje');
    divForm.after(mensaje);

    // 📘 Contenedor de libros
    let booksContainer = document.getElementById('booksContainer');
    if (!booksContainer) {
        booksContainer = document.createElement('div');
        booksContainer.id = 'booksContainer';
        document.body.appendChild(booksContainer);
    }

    // ✳️ Evento: enviar formulario
    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const read = form.querySelector('input[name="disponible"]:checked')?.value === 'si';
        const newBook = addBookToLibrary(
            inputTitle.value.trim(),
            inputAuthor.value.trim(),
            parseInt(inputPages.value),
            read
        );

        // 📗 Crear elemento visual del libro
        const book = document.createElement('div');
        book.classList.add('book-item');
        book.textContent = `- ${newBook.info()}`;

        // 🔘 Botones internos del libro
        const deleteButton = createButton('Eliminar', 'button', '', () => book.remove());
        const toggleButton = createButton('Cambiar Estado', 'button', '', () => {
            newBook.read = !newBook.read;
            book.firstChild.textContent = `- ${newBook.info()}`;
        });

        const bookActions = document.createElement('div');
        bookActions.classList.add('book-actions');
        bookActions.append(deleteButton, toggleButton);
        book.appendChild(bookActions);

        booksContainer.appendChild(book);
        form.reset();

        // ✅ Mensaje de confirmación
        mensaje.textContent = '¡Se ha agregado el libro exitosamente!';
        setTimeout(() => (mensaje.textContent = ''), 2000);
    });
}
