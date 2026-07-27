import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class NotesService {
    private readonly notes = [
        {id:1,text:'İlk not'},
    ];
    private nextId = 2;

    findAll() {
        return this.notes;
    }
    findOne(id: number) {
        const note = this.notes.find(note => note.id === id);
        if (!note) {
            throw new NotFoundException(`ID değeri ${id} olan not bulunamadı`);
        }
        return note;
    }
    create(text: string) {
        const newNote ={
            id: this.nextId++,
            text: text,
        }
        this.notes.push(newNote);
        return newNote;
    }
    update(id: number, text: string) {
        const note = this.findOne(id);

        note.text = text;
        return note;
    }
    remove(id: number) {
        const note = this.findOne(id);
        const noteIndex = this.notes.findIndex((note)=> note.id === id);
        this.notes.splice(noteIndex, 1);
        return note;
    }
}