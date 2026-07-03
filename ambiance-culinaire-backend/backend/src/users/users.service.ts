import { Injectable, NotFoundException } from '@nestjs/common';
import { DeepPartial } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Role } from '../common/enums/role.enum';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  async findAll(): Promise<Partial<User>[]> {
    const users = await this.usersRepository.find({ order: { createdAt: 'DESC' } });
    return users.map(({ password, ...user }) => user);
  }

  async findById(id: string): Promise<User> {
    const user = await this.usersRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException('Utilisateur introuvable');
    }
    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { email } });
  }

  async createUser(payload: DeepPartial<User>): Promise<User> {
    const user = this.usersRepository.create(payload);
    return this.usersRepository.save(user);
  }

  async updateRole(id: string, role: Role): Promise<Partial<User>> {
    const user = await this.findById(id);
    user.role = role;
    const saved = await this.usersRepository.save(user);
    const { password, ...safeUser } = saved;
    return safeUser;
  }

  sanitize(user: User): Partial<User> {
    const { password, ...safeUser } = user;
    return safeUser;
  }
}
