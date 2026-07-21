import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ _id: false })
class CategoryConfig {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, min: 0, max: 100 })
  percentage: number;
}

export type UserConfigDocument = UserConfig & Document;

@Schema({ timestamps: true })
// Cet index empêche d'avoir deux configurations pour le même mois/année
@Schema({ collection: 'userconfigs' })
export class UserConfig {
  @Prop({ required: true })
  year: number; // Ex: 2026

  @Prop({ required: true, min: 1, max: 12 })
  month: number; // Ex: 7 (pour Juillet)

  @Prop({ required: true, default: 0 })
  salary: number;

  @Prop({
    type: [CategoryConfig],
    default: [
      {
        name: 'Plaisirs',
        percentage: 0,
      },
      {
        name: 'Épargne',
        percentage: 0,
      },
    ],
  })
  categories: CategoryConfig[];
}

export const UserConfigSchema = SchemaFactory.createForClass(UserConfig);
// On applique l'index unique composé
UserConfigSchema.index({ year: 1, month: 1 }, { unique: true });
