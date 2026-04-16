import { IsString, IsNumber, IsArray, IsOptional } from 'class-validator';

export class CheckoutDto {
  @IsString()
  firstName!: string;

  @IsString()
  lastName!: string;

  @IsString()
  address!: string;

  @IsString()
  postalCode!: string;

  @IsString()
  city!: string;

  @IsString()
  country!: string;

  // Added fields to match the frontend request payload
  @IsString()
  @IsOptional()
  shippingMethod?: string;

  @IsArray()
  @IsOptional()
  cartItems?: any[];

  @IsNumber()
  @IsOptional()
  total?: number;
}
