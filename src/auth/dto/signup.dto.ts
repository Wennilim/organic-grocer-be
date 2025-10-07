import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsDateString,
  MinLength,
} from 'class-validator';

export class SignupDto {
  @IsNotEmpty({ message: 'Email is required' })
  @IsEmail({}, { message: 'Invalid email format' })
  email: string;

  @IsNotEmpty({ message: 'Password is required' })
  @MinLength(6, { message: 'Password must be at least 6 characters long' })
  password: string;

  @IsNotEmpty({ message: 'Username is required' })
  name: string;

  @IsNotEmpty({ message: 'Gender is required' })
  gender?: string;

  @IsNotEmpty({ message: 'Birthday is required' })
  @IsDateString() // 前端传 "2025-10-06" 会自动转成 Date
  birthday?: Date;

  @IsNotEmpty({ message: 'Shipping address is required' })
  shippingAddress?: string;

  @IsNotEmpty({ message: 'State is required' })
  state: string;

  @IsNotEmpty({ message: 'Phone number is required' })
  phoneNumber?: string;

  @IsOptional()
  role?: string;
}
