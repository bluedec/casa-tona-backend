
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {

  isSessionValid(sessionToken: string): boolean {
    const isSessionValid = true;
    //
    // Ask supabase if session is valid
    //
    return isSessionValid;
  }

  refreshSession(refreshToken: string): string {
    let refreshedSession = false;
    let newToken = undefined;
    //
    // Ask supabase to refresh the session
    //
    if (newToken) {
      return newToken;
    } else {
      throw new HttpException('Unable to refresh session', HttpStatus.CONFLICT);
    }


  }

}
