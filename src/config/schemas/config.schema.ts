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
@Schema({ collection: 'userconfigs' }) // On peut spécifier le nom de la collection si nécessaire
export class UserConfig {
  @Prop({ required: true })
  year: number; // L'année pour laquelle cette configuration est applicable

  @Prop({ required: true })
  month: number; // Le mois pour lequel cette configuration est applicable (1-12)

  @Prop({ required: true, default: 0 })
  salary: number; // Ton salaire mensuel

  // Un tableau contenant tes catégories et leurs pourcentages
  @Prop({ type: [CategoryConfig], default: [] })
  categories: CategoryConfig[];
}

export const UserConfigSchema = SchemaFactory.createForClass(UserConfig);

UserConfigSchema.index({ year: 1, month: 1 }, { unique: true }); // Assure qu'il n'y a qu'une config par année et mois
