import { Body,Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { NotesService } from './notes.service';

@Controller('notes')
export class NotesController {
    constructor(private readonly notesService: NotesService) {}

    @Get()
    findAll() {
        return this.notesService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.notesService.findOne(Number(id));
    }
    @Post()
    create(@Body('text') text: string) {
        return this.notesService.create(text);
    }
    @Patch(':id')
    update(
        @Param('id') id: string,
        @Body('text') text: string)
    {
        return this.notesService.update(Number(id), text);
    }
    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.notesService.remove(Number(id));
    }
}