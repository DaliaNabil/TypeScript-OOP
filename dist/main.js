"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class User {
    id;
    name;
    email;
    _password;
    phone;
    _age;
    constructor(id, name, email, password, phone, age) {
        this.id = id;
        this.name = name;
        this.email = email;
        this._password = password;
        this.phone = phone;
        if (age >= 18 && age <= 60) {
            this._age = age;
        }
        else {
            throw new Error("Age must be between 18 and 60 years old.");
        }
    }
    displayInfo() {
        console.log(`User Info: [ID: ${this.id}, Name: ${this.name}, Email: ${this.email}, Age: ${this._age}]`);
    }
}
class Admin extends User {
    constructor(id, name, email, password, phone, age) {
        super(id, name, email, password, phone, age);
    }
    manageNotes() {
        console.log(`Admin ${this.name} is now managing notes...`);
    }
}
class Note {
    id;
    tittle;
    content;
    userId;
    constructor(id, tittle, content, userId) {
        this.id = id;
        this.tittle = tittle;
        this.content = content;
        this.userId = userId;
    }
    preview() {
        const words = this.content.split(" ");
        if (words.length > 20) {
            return words.slice(0, 20).join(" ") + "...";
        }
        return this.content;
    }
}
class NoteBook {
    notes = [];
    addNote(note) {
        this.notes.push(note);
        console.log(`Note "${note.tittle}" added to the notebook.`);
    }
    removeNote(noteId) {
        const noteLength = this.notes.length;
        this.notes = this.notes.filter((note) => note.id !== noteId);
        if (this.notes.length < noteLength) {
            console.log(`Note with ID ${noteId} has been removed.`);
        }
        else {
            console.log(`Note with ID ${noteId} not found.`);
        }
    }
}
class User1 {
    id;
    name;
    email;
    _password;
    phone;
    _age;
    notebooks = [];
    constructor(id, name, email, password, phone, age) {
        this.id = id;
        this.name = name;
        this.email = email;
        this._password = password;
        this.phone = phone;
        if (age >= 18 && age <= 60) {
            this._age = age;
        }
        else {
            throw new Error("Age must be between 18 and 60 years old.");
        }
    }
    addNoteBook(notebook) {
        this.notebooks.push(notebook);
    }
    displayInfo() {
        console.log(`User1: ${this.name}, Notebooks : ${this.notebooks.length}`);
    }
}
class Storage {
    items = [];
    addItem(item) {
        this.items.push(item);
        console.log("Item added to storage.");
    }
    removeItem(item) {
        this.items = this.items.filter(i => i !== item);
        console.log("Item removed from storage.");
    }
    getAllItems() {
        return this.items;
    }
}
