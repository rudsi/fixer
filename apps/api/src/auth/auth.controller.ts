import { Body, Controller, Post } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { RegisterClientDto } from "./dto/register-client.dto";
import { RegisterProviderDto } from "./dto/register-provider.dto";
import { LoginClientDto } from "./dto/login-client.dto";
import { LoginProviderDto } from "./dto/login-provider.dto";

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // Client endpoints
  @Post("register-client")
  async registerClient(@Body() dto: RegisterClientDto) {
    return this.authService.registerClient(dto);
  }

  @Post("login-client")
  async loginClient(@Body() dto: LoginClientDto) {
    return this.authService.loginClient(dto);
  }

  // Provider endpoints
  @Post("register-provider")
  async registerProvider(@Body() dto: RegisterProviderDto) {
    return this.authService.registerProvider(dto);
  }

  @Post("login-provider")
  async loginProvider(@Body() dto: LoginProviderDto) {
    return this.authService.loginProvider(dto);
  }
}
