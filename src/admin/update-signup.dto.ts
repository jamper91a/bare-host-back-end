import { IsBoolean, IsEnum, IsOptional } from 'class-validator';

export enum SignupStatusDto {
  PENDING = 'PENDING',
  ACTIVE = 'ACTIVE',
  SUSPENDED = 'SUSPENDED',
  CANCELLED = 'CANCELLED',
}

export class UpdateSignupDto {
  @IsOptional()
  @IsEnum(SignupStatusDto)
  status?: SignupStatusDto;

  @IsOptional()
  @IsBoolean()
  paid?: boolean;
}
