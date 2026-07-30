import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { Document } from 'mongoose';

export type ExpenseDocument = Expense & Document;

export enum ExpenseType {
  FIXED = 'FIXED',
  VARIABLE = 'VARIABLE',
}

@Schema({ timestamps: true })
export class Expense {
  @ApiProperty({
    description: 'Identifiant unique de la dépense',
    example: '64b8f1e2c9a1f2b3d4e5f6g7',
  })
  @Prop({ required: true, unique: true })
  id: string;

  // Optionnel : utile pour filtrer les dépenses ponctuelles (Plaisir)
  @Prop({ required: false })
  year?: number;

  @Prop({ required: false })
  month?: number;

  @ApiProperty({ description: 'Titre', example: 'Loyer' })
  @Prop({ required: true })
  title: string;

  @ApiProperty({ description: 'Montant', example: 800 })
  @Prop({ required: true })
  amount: number;

  @ApiProperty({ description: 'Type de dépense', example: 'FIXED' })
  @Prop({
    required: true,
    enum: ExpenseType,
    default: ExpenseType.VARIABLE,
  })
  type: ExpenseType;

  @ApiProperty({ description: 'Catégorie', example: 'Plaisirs' })
  @Prop({ required: true })
  Category: string;

  @ApiProperty({ description: 'Date de la dépense' })
  @Prop({ required: true, default: Date.now })
  date: Date;
}

export const ExpenseSchema = SchemaFactory.createForClass(Expense);
