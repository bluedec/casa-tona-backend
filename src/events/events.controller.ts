import { Controller, Get } from '@nestjs/common';
import { EventsService } from './events.service';

@Controller("events")
export class EventsController {
  constructor(private readonly eventService: EventsService) {}

  @Get()
  getEvents(): string {
    return this.eventService.getEvents();
  }
}
