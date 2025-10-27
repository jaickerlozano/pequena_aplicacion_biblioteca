// Constructos de objetos
//Escribe un constructor para crear objetos "Libro". Lo revisaremos en el próximo proyecto. Tus objetos libro deben tener el title, author el número de pages y si tienes o no read el libro.

// Coloque una función en el constructor que pueda informar la información del libro de la siguiente manera:
// theHobbit.info(); // "The Hobbit by J.R.R. Tolkien, 295 pages, not read yet"

import { createForm } from "./formulario.js";

// Biblioteca
const myLibrary = [];

function Book(title, author, pages, read = false) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    }
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.info = () => {
        return `ID:${this.id}, ${this.title} by ${this.author}, ${this.pages} pages, ${this.read ? 'read' : 'not read yet'}`;
    }
}

export function addBookToLibrary(title, author, pages, read = false) {
    // Se crea el el libro
    const newBook = new Book (title, author, pages, read);

    // Se añade el libro a la biblioteca
    myLibrary.push(newBook);

    // Se comprueba que se agregaron
    console.log("📚 Libro agregado:", newBook);
    showBook();  // 👈 Mostrar todos los libros tras agregar

    return newBook;
}

export function deleteBook() {
    
}

export function showBook() {
    return myLibrary.forEach((book) => {
        console.log(book.info());
    })
}

// DOM
const addBookButton = document.getElementById('addBookButton');

// Eventos
addBookButton.addEventListener('click', () => {
    // Crear formulario
    createForm();
})

// Ejemplo de uso
// addBookToLibrary("Cien años de soledad", "Gabriel García Márquez", 295, true);
// addBookToLibrary("1984", "George Orwell", 340, false);
// addBookToLibrary("El Quijote", "Miguel de Cervantes", 900, true);
