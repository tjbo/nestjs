import { Injectable, Post } from '@nestjs/common';

@Injectable()
export class AuthService {
  login() {
    return { msg: 'you are loggedin' };
  }

  signup() {
    return { msg: 'you are signed up' };
  }
}
