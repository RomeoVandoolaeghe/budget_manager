import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

// Définition de la sous-structure pour les catégories
@Schema({ _id: false }) // On désactive l'ID automatique pour les sous-documents
class CategoryConfig {
  @Prop({ required: true })
  name: string; // Ex: "Charges fixes", "Épargne"

  @Prop({ required: true, min: 0, max: 100 })
  percentage: number; // Ex: 50, 20
}

export type UserConfigDocument = UserConfig & Document;

@Schema({ timestamps: true }) // Ajoute automatiquement createdAt et updatedAt
export class UserConfig {
  @Prop({ required: true, default: 0 })
  salary: number; // Ton salaire mensuel

  // Un tableau contenant tes catégories et leurs pourcentages
  @Prop({ type: [CategoryConfig], default: [] })
  categories: CategoryConfig[];
}

export const UserConfigSchema = SchemaFactory.createForClass(UserConfig);
