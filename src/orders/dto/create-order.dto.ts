import { Type } from 'class-transformer';
import { IsString, IsNumber, IsPositive, Min } from 'class-validator';

export class CreateOrderDto {
  @IsString()
  product: string;

  @IsNumber()
  @IsPositive()
  @Min(1)
  @Type(() => Number)
  quantity: number;

  @IsNumber()
  @IsPositive()
  @Type(() => Number)
  price: number;
}
