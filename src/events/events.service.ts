import { Injectable } from '@nestjs/common';

@Injectable()
export class EventsService {
  getEvents(): string {
    // get events from db
    // parsed as a string
    return "";
  }
}
