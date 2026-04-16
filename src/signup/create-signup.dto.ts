import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export enum PackageType {
  BASIC = 'BASIC',
  MEDIUM = 'MEDIUM',
}

export class CreateSignupDto {
  @IsNotEmpty()
  @IsString()
  @MaxLength(120)
  fullName: string;

  @IsEmail()
  email: string;

  @IsEnum(PackageType)
  package: PackageType;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  company?: string;

  @IsOptional()
  @IsString()
  @MaxLength(253)
  domain?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  notes?: string;
}
