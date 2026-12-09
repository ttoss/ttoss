import type { OneTimeTokenPurpose } from '@ttoss/auth-core';
import { Column, DataType, Model, Table } from '@ttoss/postgresdb';

/**
 * One request for mail to an address, the record the send rate limit counts.
 * A table shared by every instance, so the limit holds for the fleet rather
 * than per replica.
 */
@Table({
  tableName: 'auth_mail_requests',
  modelName: 'authMailRequest',
  updatedAt: false,
  indexes: [{ fields: ['email', 'purpose', 'requested_at'] }],
})
export class AuthMailRequest extends Model {
  /** Normalized address mail was requested for. */
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare email: string;

  /** The flow the mail was requested for. */
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare purpose: OneTimeTokenPurpose;

  /** Instant of the request. */
  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  declare requestedAt: Date;
}
