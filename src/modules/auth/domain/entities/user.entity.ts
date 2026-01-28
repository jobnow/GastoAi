export class UserEntity {
  constructor(
    public readonly id: string,
    public readonly email: string,
    public readonly password: string,
    public readonly name: string,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}

  static fromPrisma(data: any): UserEntity {
    return new UserEntity(
      data.id,
      data.email,
      data.password,
      data.name,
      data.createdAt,
      data.updatedAt,
    );
  }
}
