// Production Wallet System - Live AXC Implementation
import crypto from 'crypto'
import { scrypt } from 'crypto'
import { promisify } from 'util'

const scryptAsync = promisify(scrypt)

export interface WalletData {
  address: string
  publicKey: string
  encryptedPrivateKey: string
  keyDerivation: {
    salt: string
    iterations: number
  }
  createdAt: number
  metadata: {
    id: string
    username: string
    email: string
  }
}

export interface WalletBalance {
  AXC: number
  BTC: number
  ETH: number
  USDC: number
  SOL: number
  total: number
}

export class WalletSystem {
  private static readonly AES_ALGORITHM = 'aes-256-gcm'
  private static readonly SCRYPT_N = 16384
  private static readonly SCRYPT_R = 8
  private static readonly SCRYPT_P = 1

  static generateWalletId(): string {
    return `AUR_${crypto.randomBytes(16).toString('hex').toUpperCase()}`
  }

  static async createWallet(password: string, username: string, email: string): Promise<WalletData> {
    // Generate keypair
    const privateKey = crypto.randomBytes(32)
    const publicKey = crypto.createPublicKey({
      key: privateKey,
      format: 'der',
      type: 'pkcs8',
    })

    const address = `0x${crypto.createHash('sha256').update(publicKey.export({ format: 'pem', type: 'spki' })).digest('hex').slice(0, 40)}`

    // Encrypt private key with password
    const salt = crypto.randomBytes(32)
    const derivedKey = await scryptAsync(password, salt, 32)
    const iv = crypto.randomBytes(16)
    const cipher = crypto.createCipheriv(this.AES_ALGORITHM, derivedKey as Buffer, iv)

    let encrypted = cipher.update(privateKey)
    encrypted = Buffer.concat([encrypted, cipher.final()])

    const authTag = cipher.getAuthTag()

    return {
      address,
      publicKey: publicKey.export({ format: 'pem', type: 'spki' }).toString(),
      encryptedPrivateKey: Buffer.concat([authTag, iv, encrypted]).toString('base64'),
      keyDerivation: {
        salt: salt.toString('base64'),
        iterations: this.SCRYPT_N,
      },
      createdAt: Date.now(),
      metadata: {
        id: this.generateWalletId(),
        username,
        email,
      },
    }
  }

  static async decryptPrivateKey(walletData: WalletData, password: string): Promise<Buffer> {
    const salt = Buffer.from(walletData.keyDerivation.salt, 'base64')
    const derivedKey = await scryptAsync(password, salt, 32)

    const encryptedData = Buffer.from(walletData.encryptedPrivateKey, 'base64')
    const authTag = encryptedData.slice(0, 16)
    const iv = encryptedData.slice(16, 32)
    const encrypted = encryptedData.slice(32)

    const decipher = crypto.createDecipheriv(this.AES_ALGORITHM, derivedKey as Buffer, iv)
    decipher.setAuthTag(authTag)

    let decrypted = decipher.update(encrypted)
    decrypted = Buffer.concat([decrypted, decipher.final()])

    return decrypted
  }

  static sign(privateKey: Buffer, message: string): string {
    const sign = crypto.createSign('sha256')
    sign.update(message)
    return sign.sign(
      {
        key: privateKey,
        format: 'der',
        type: 'pkcs8',
      },
      'base64'
    )
  }

  static verify(publicKey: string, message: string, signature: string): boolean {
    const verify = crypto.createVerify('sha256')
    verify.update(message)
    return verify.verify(publicKey, signature, 'base64')
  }

  static exportPrivateKey(privateKey: Buffer): string {
    return privateKey.toString('hex')
  }

  static importPrivateKey(keyHex: string): Buffer {
    return Buffer.from(keyHex, 'hex')
  }
}

export const walletSystem = new WalletSystem()
