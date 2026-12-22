import { IsBoolean } from 'class-validator';

export class UpdateProductPublishedDto {
  @IsBoolean()
  published!: boolean;
}
