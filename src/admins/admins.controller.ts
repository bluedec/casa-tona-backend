import { Body, Controller, Get, Post, Req } from '@nestjs/common';
import { AdminService } from './admins.service';
import { CreateAdminDto } from 'src/dto/create-admin.dto';

@Controller("admins")
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get()
  getAdmins() {
    return this.adminService.get();
  }

  @Post()
  createAdmin(@Req() request: Request): boolean {
    console.log("BODY:", request.body);
    console.log("HEADERS:", request.headers);
    //const user_token = request.headers.get("Authorization");
    //console.log(user_token);

    return this.adminService.create({ name: "test", email: "wow"}, "");
  }
}
