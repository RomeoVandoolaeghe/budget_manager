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

// Un seul @Schema : s'il y en a deux, seul le plus bas est pris en compte
@Schema({ collection: 'userconfigs', timestamps: true })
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
        name: 'Épargne',
      },
    ],
  })
  categories: CategoryConfig[];
}

export const UserConfigSchema = SchemaFactory.createForClass(UserConfig);
// On applique l'index unique composé
UserConfigSchema.index({ year: 1, month: 1 }, { unique: true });
