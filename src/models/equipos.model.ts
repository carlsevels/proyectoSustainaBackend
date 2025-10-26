// See https://sequelize.org/master/manual/model-basics.html
// for more of what you can do here.
import { Sequelize, DataTypes, Model } from 'sequelize';
import { Application } from '../declarations';
import { HookReturn } from 'sequelize/types/hooks';
import { Users } from './users.model';
import { DetallesEquipos } from './detalles-equipos.model';
import { EquiposUsers } from './equipos-users.model';

export class Equipos extends Model {
  public nombre!: string;
  public personasMinimas!: number;
  public detallesEquipos!: DetallesEquipos;
}

export default function (app: Application): typeof Model {
  const sequelizeClient: Sequelize = app.get('sequelizeClient');
  const equipos = Equipos.init({
    nombre: {
      type: DataTypes.STRING,
      allowNull: false
    },
    personasMinimas: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    sequelize: sequelizeClient,
    tableName: 'equipos',
    hooks: {
      beforeCount(options: any): HookReturn {
        options.raw = true;
      }
    }
  });

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  (equipos as any).associate = function (models: any): void {
    // Define associations here
    // See https://sequelize.org/master/manual/assocs.html
    equipos.hasMany(Users, { foreignKey: "equipoId", as: "users" });
    equipos.belongsTo(DetallesEquipos, { foreignKey: "detallesEquiposId", as: "detallesEquipo" });
    equipos.hasOne(EquiposUsers, {foreignKey: "equipoId", as: "equiposUsers"});
    equipos.sync({ alter: true });
  };

  return equipos;
}
