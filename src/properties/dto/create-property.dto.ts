import { IsString, IsNotEmpty, IsNumber, IsOptional, IsArray } from 'class-validator';

export class CreatePropertyDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  description: string;

  @IsString()
  location: string;

  @IsNumber()
  pricePerNight: number;

  @IsArray()
  @IsOptional()
  images?: string[];
}
