import { Injectable } from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';
import { CreateAdminDto } from 'src/dto/create-admin.dto';
import { SupabaseService } from 'src/supabase/supabase.service';

@Injectable()
export class AdminService {
  private supabase: SupabaseClient;

  constructor(private supabaseService: SupabaseService) {
    this.supabase = this.supabaseService.getClient()
  };

  get() {
    this.supabase.from('admins').select().then((res) => {
      console.log(res)
      return res;
    });
  }

  create(adminData: CreateAdminDto, userToken: string | null): any {
    this.supabase.from('admins').insert(adminData).then((res) => {
      console.log("RESPONSE", res);
      return true;
    });
  }
}
