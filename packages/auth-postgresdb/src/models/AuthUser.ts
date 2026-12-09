import { Column, DataType, Model, PrimaryKey, Table } from '@ttoss/postgresdb';

/**
 * The user record email authentication reads and writes: the columns the
 * engine needs, and nothing else. Application data about the user lives in
 * the application's own tables, keyed by `id`.
 */
@Table({
  tableName: 'auth_users',
  modelName: 'authUser',
})
export class AuthUser extends Model {
  /** The user's id. */
  @PrimaryKey
  @Column({
    type: DataType.UUID,
    allowNull: false,
    defaultValue: DataType.UUIDV4,
  })
  declare id: string;

  /** Normalized email address, unique. */
  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  })
  declare email: string;

  /** Password hash, or `null` for a user who never set a password. */
  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  declare passwordHash: string | null;

  /** Whether the address has been confirmed. */
  @Column({
    type: DataType.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  })
  declare emailVerified: boolean;
}
