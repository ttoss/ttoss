import { Column, DataType, Model, PrimaryKey, Table } from '@ttoss/postgresdb';

/**
 * An opaque access token or personal API key, stored by hash so a database
 * dump yields no usable credential.
 */
@Table({
  tableName: 'auth_access_tokens',
  modelName: 'authAccessToken',
  indexes: [{ fields: ['subject'] }, { fields: ['expires_at'] }],
})
export class AuthAccessToken extends Model {
  /** SHA-256 hash (hex) of the opaque token. */
  @PrimaryKey
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare tokenHash: string;

  /** The `client_id` the token was issued to. */
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare clientId: string;

  /** The authenticated end-user subject identifier. */
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare subject: string;

  /** The scopes granted to the token. */
  @Column({
    type: DataType.JSONB,
    allowNull: false,
  })
  declare scopes: string[];

  /** Instant after which the token is invalid, or `null` if it never expires. */
  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  declare expiresAt: Date | null;

  /** Instant the token was last presented. */
  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  declare lastUsedAt: Date | null;

  /** Masked prefix safe to show in listing UIs. */
  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  declare displayPrefix: string | null;

  /**
   * The instant the issuer gave as the token's creation time. Kept apart from
   * the row's managed `createdAt`, which Sequelize stamps itself on insert.
   */
  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  declare issuedAt: Date | null;
}
