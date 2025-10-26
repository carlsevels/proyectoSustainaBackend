// See https://sequelize.org/master/manual/model-basics.html
// for more of what you can do here.
import { Sequelize, DataTypes, Model } from 'sequelize';
import { Application } from '../declarations';
import { HookReturn } from 'sequelize/types/hooks';
import { Equipos } from './equipos.model';
import { Users } from './users.model';
import { Status } from './status.model';
import { f } from 'genkit/lib/index-oOKwwZT5';

export class EquiposUsers extends Model {
  public equipoId!: number;
  public userId!: number;
  public statusId!: number;
}

export default function (app: Application): typeof Model {
  const sequelizeClient: Sequelize = app.get('sequelizeClient');
  const equiposUsers = EquiposUsers.init({
    equipoId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    statusId: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    sequelize: sequelizeClient,
    tableName: 'equipos_users',
    hooks: {
      beforeCount(options: any): HookReturn {
        options.raw = true;
      }
    }
  });

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  (equiposUsers as any).associate = function (models: any): void {
    // Define associations here
    // See https://sequelize.org/master/manual/assocs.html
    equiposUsers.belongsTo(Equipos, { foreignKey: "equipoId", as: "equipo" });
    equiposUsers.belongsTo(Users, { foreignKey: "userId", as: "user" });
    equiposUsers.belongsTo(Status, {foreignKey: "statusId", as: "status"})
    equiposUsers.sync({ alter: true });
  };

  return equiposUsers;
}
