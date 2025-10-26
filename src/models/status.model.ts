// See https://sequelize.org/master/manual/model-basics.html
// for more of what you can do here.
import { Sequelize, DataTypes, Model } from 'sequelize';
import { Application } from '../declarations';
import { HookReturn } from 'sequelize/types/hooks';
import { EquiposUsers } from './equipos-users.model';

export class Status extends Model {
  public name!: string;
}

export default function (app: Application): typeof Model {
  const sequelizeClient: Sequelize = app.get('sequelizeClient');
  const status = Status.init({
    name: {
      type: DataTypes.STRING,
      allowNull: false
    }
  }, {
    sequelize: sequelizeClient,
    tableName: 'status',
    hooks: {
      beforeCount(options: any): HookReturn {
        options.raw = true;
      }
    }
  });

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  (status as any).associate = function (models: any): void {
    // Define associations here
    // See https://sequelize.org/master/manual/assocs.html
    status.hasOne(EquiposUsers, { foreignKey: "statusId", as: "equipoUser" })
    status.sync({ alter: true });
  };

  return status;
}
