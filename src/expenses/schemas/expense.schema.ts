import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ExpenseDocument = Expense & Document;

@Schema({ timestamps: true, id: true }) // Ajoute automatiquement createdAt et updatedAt, et génère un ID unique
export class Expense {
  @Prop({ required: true })
  title: string; // Ex: "Courses Auchan", "Abonnement Netflix"

  @Prop({ required: true, min: 0 })
  amount: number; // Le montant de la dépense

  @Prop({ required: true })
  category: string; // Doit correspondre au nom d'une de tes catégories (ex: "Charges fixes")

  @Prop({ required: true, default: Date.now })
  date: Date; // La date de la dépense (par défaut aujourd'hui)
}

export const ExpenseSchema = SchemaFactory.createForClass(Expense);
