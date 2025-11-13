import {
  Injectable,
  BadRequestException,
  UnauthorizedException,
} from "@nestjs/common";
import { DrizzleService } from "../db/drizzle.service";
import { clients, providers } from "../db/schema";
import { RegisterClientDto } from "./dto/register-client.dto";
import { RegisterProviderDto } from "./dto/register-provider.dto";
import { LoginClientDto } from "./dto/login-client.dto";
import { LoginProviderDto } from "./dto/login-provider.dto";
import { eq } from "drizzle-orm";
import * as bcrypt from "bcryptjs";

@Injectable()
export class AuthService {
  constructor(private drizzle: DrizzleService) {}
 
  async registerClient(data: RegisterClientDto) {
    const existingUser = await this.drizzle.db.query.clients.findFirst({
      where: eq(clients.email, data.email),
    });

    if (existingUser) throw new BadRequestException("Email already in use");

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const [client] = await this.drizzle.db
      .insert(clients)
      .values({
        name: data.name,
        email: data.email,
        password: hashedPassword,
      })
      .returning({ id: clients.id });

    return { message: "Client registered successfully", clientId: client.id };
  }

  async loginClient(data: LoginClientDto) {
    const client = await this.drizzle.db.query.clients.findFirst({
      where: eq(clients.email, data.email),
    });

    if (!client) throw new UnauthorizedException("Invalid credentials");

    const isPasswordValid = await bcrypt.compare(data.password, client.password);
    if (!isPasswordValid)
      throw new UnauthorizedException("Invalid credentials");

    return { message: "Login successful", clientId: client.id };
  }
 
  async registerProvider(data: RegisterProviderDto) {
    const existingUser = await this.drizzle.db.query.providers.findFirst({
      where: eq(providers.email, data.email),
    });

    if (existingUser) throw new BadRequestException("Email already in use");

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const [provider] = await this.drizzle.db
      .insert(providers)
      .values({
        name: data.name,
        email: data.email,
        password: hashedPassword,
      })
      .returning({ id: providers.id });

    return { message: "Provider registered successfully", providerId: provider.id };
  }

  async loginProvider(data: LoginProviderDto) {
    const provider = await this.drizzle.db.query.providers.findFirst({
      where: eq(providers.email, data.email),
    });

    if (!provider) throw new UnauthorizedException("Invalid credentials");

    const isPasswordValid = await bcrypt.compare(
      data.password,
      provider.password,
    );
    if (!isPasswordValid)
      throw new UnauthorizedException("Invalid credentials");

    return { message: "Login successful", providerId: provider.id };
  }
}
