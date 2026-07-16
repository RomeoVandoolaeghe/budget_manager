import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { Document } from 'mongoose';

export type ExpenseDocument = Expense & Document;

@Schema({ timestamps: true })
export class Expense {
  @ApiProperty({ description: "L'ID unique", example: 0 })
  @Prop({ type: Number })
  _id: number;

  @ApiProperty({ description: 'Titre', example: 'Loyer' })
  @Prop({ required: true })
  title: string;

  @ApiProperty({ description: 'Montant', example: 800 })
  @Prop({ required: true })
  amount: number;

  @ApiProperty({ description: 'Catégorie', example: 'Charges fixes' })
  @Prop({ required: true })
  category: string; // "Charges fixes", "Épargne", ou "Plaisir"

  @ApiProperty({ description: 'Est-ce une charge fixe ?', example: true })
  @Prop({ required: true, default: false })
  isFixed: boolean; // true pour une charge fixe, false pour une dépense ponctuelle

  @ApiProperty({ description: 'Date de la dépense' })
  @Prop({ required: true, default: Date.now })
  date: Date;
}

export const ExpenseSchema = SchemaFactory.createForClass(Expense);
