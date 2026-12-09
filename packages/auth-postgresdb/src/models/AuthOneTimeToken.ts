import type { OneTimeTokenPurpose } from '@ttoss/auth-core';
import { Column, DataType, Model, PrimaryKey, Table } from '@ttoss/postgresdb';

/**
 * A mailed link or code, stored by hash and keyed by `(tokenHash, purpose)`,
 * so a token minted for one flow cannot be redeemed by another.
 */
@Table({
  tableName: 'auth_one_time_tokens',
  modelName: 'authOneTimeToken',
  indexes: [{ fields: ['email', 'purpose'] }, { fields: ['expires'] }],
})
export class AuthOneTimeToken extends Model {
  /** SHA-256 hash (hex) of the token. */
  @PrimaryKey
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare tokenHash: string;

  /** The flow the token was issued for. */
  @PrimaryKey
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare purpose: OneTimeTokenPurpose;

  /** Normalized address the token was mailed to. */
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare email: string;

  /** The user the token signs in, or `null` before the user row exists. */
  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  declare userId: string | null;

  /** Instant after which the token is invalid. */
  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  declare expires: Date;

  /** Wrong guesses recorded against the token. */
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 0,
  })
  declare attempts: number;
}
