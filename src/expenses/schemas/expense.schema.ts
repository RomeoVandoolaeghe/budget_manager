import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { Document } from 'mongoose';

export type ExpenseDocument = Expense & Document;

@Schema({ timestamps: true })
export class Expense {
  @ApiProperty({
    description: 'Identifiant unique de la dépense',
    example: '64b8f1e2c9a1f2b3d4e5f6g7',
  })
  @Prop({ required: true, unique: true })
  id: string;

  @ApiProperty({ description: 'Année', example: 2024 })
  @Prop({ required: true })
  year: number;

  @ApiProperty({ description: 'Mois', example: 6 })
  @Prop({ required: true })
  month: number;

  @ApiProperty({ description: 'Titre', example: 'Loyer' })
  @Prop({ required: true })
  title: string;

  @ApiProperty({ description: 'Montant', example: 800 })
  @Prop({ required: true })
  amount: number;

  @ApiProperty({ description: 'Catégorie', example: 'Plaisirs' })
  @Prop({ required: true })
  Category: string;

  @ApiProperty({ description: 'Est-ce une charge fixe ?', example: true })
  @Prop({ required: true, default: false })
  isFixed: boolean; // true pour une charge fixe, false pour une dépense ponctuelle

  @ApiProperty({ description: 'Date de la dépense' })
  @Prop({ required: true, default: Date.now })
  date: Date;
}

export const ExpenseSchema = SchemaFactory.createForClass(Expense);
