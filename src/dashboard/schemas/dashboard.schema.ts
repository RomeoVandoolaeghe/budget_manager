import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Dashboard {
  @Prop({ required: true })
  totalChargesFixes: number;

  @Prop({ required: true })
  totalPlaisirs: number;

  @Prop({ required: true })
  totalEpargne: number;
}

export type DashboardDocument = Dashboard & Document;
export const DashboardSchema = SchemaFactory.createForClass(Dashboard);
