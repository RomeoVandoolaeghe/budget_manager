import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Dashboard, DashboardDocument } from './schemas/dashboard.schema';

@Injectable()
export class DashboardService {
    constructor(
        @InjectModel(Dashboard.name) private dashboardModel: Model<DashboardDocument>,
    ) {}

  async getDashboardData() {
     // Replace with actual logic to calculate total fixed charges
    const totalPlaisirs = 0;
    const totalEpargne = 0; // Replace with actual logic to calculate total savings

    return {
      totalChargesFixes,
      totalPlaisirs,
      totalEpargne,
    };
  }
}
