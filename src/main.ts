//Q1
class User {
  public id: number;
  public name: string;
  public email: string;
  private _password: string;
  public phone: string;
  private _age: number;

  public notebooks: NoteBook[] = []; 

  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number,
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this._password = password;
    this.phone = phone;

    if (age >= 18 && age <= 60) {
      this._age = age;
    } else {
      throw new Error("Age must be between 18 and 60 years old.");
    }
  }
  //Q6
   public addNoteBook(notebook: NoteBook): void {
        this.notebooks.push(notebook);
    }

  public displayInfo(): void {
    console.log(
      `User Info: [ID: ${this.id}, Name: ${this.name}, Email: ${this.email}, Age: ${this._age}]`,
    );
  }
}

// const user1 = new User(1, "Dalia","dalia@gmail.com", "password123", "1234567890", 25);
// user1.displayInfo();


//Q2
class Admin extends User {
  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number,
  ) {
    super(id, name, email, password, phone, age);
  }

  public manageNotes(): void {
    console.log(`Admin ${this.name} is now managing notes...`);
  }
}

// const admin1 = new Admin(2, "Yassin", "yassin@gmail.com", "yassinpassword123", "321554", 30);
// admin1.displayInfo();
// admin1.manageNotes();


//Q3
class Note {
  public id: number;
  public tittle: string;
  public content: string;
  public userId: number;

  constructor(id: number, tittle: string, content: string, userId: number) {
    this.id = id;
    this.tittle = tittle;
    this.content = content;
    this.userId = userId;
  }

  public preview(): string {
    const words = this.content.split(" ");

    if (words.length > 20) {
      return words.slice(0, 20).join(" ") + "...";
    }

    return this.content;
  }
}

//Q4
//Q5
class NoteBook {
  private notes: Note[] = [];

  public addNote(note: Note): void {
    this.notes.push(note);
    console.log(`Note "${note.tittle}" added to the notebook.`);
  }

  public removeNote(noteId: number): void {
    const noteLength = this.notes.length;
    this.notes = this.notes.filter((note) => note.id !== noteId);

    if (this.notes.length < noteLength) {
      console.log(`Note with ID ${noteId} has been removed.`);
    } else {
      console.log(`Note with ID ${noteId} not found.`);
    }
  }
}

// const myBook = new NoteBook();

// const n1 = new Note(1, "Assignment 1", "Finish", 1);
// const n2 = new Note(2, "Assignment 2", "Review", 1);

// myBook.addNote(n1);
// myBook.addNote(n2);

// myBook.removeNote(1);

// myBook.removeNote(100);


//Q6
// const workNotes = new NoteBook();
// const dalia = new User(1, "Dalia", "dalia@example.com", "123", "012", 22);
// dalia.addNoteBook(workNotes);
// dalia.displayInfo();
//////////////////////////////////////////////////////
//Q7
class Storage<T> {
    private items: T[] = [];

    public addItem(item: T): void {
        this.items.push(item);
        console.log("Item added to storage.");
    }

    public removeItem(item: T): void {
        this.items = this.items.filter(i => i !== item);
        console.log("Item removed from storage.");
    }

    public getAllItems(): T[] {
        return this.items;
    }
}

// const namesStorage = new Storage<string>();
// namesStorage.addItem("Dalia");
// namesStorage.addItem("Ahmed");
// console.log("All Names:", namesStorage.getAllItems());

// namesStorage.removeItem("Ahmed");
// console.log( namesStorage.getAllItems());

///////////////////////////////////////


//Inheritance Admin ──▷ User
//Composition NoteBook ◆── Note
//Aggregation User ◇── NoteBook
// association Note ───> User