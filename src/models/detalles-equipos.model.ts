// See https://sequelize.org/master/manual/model-basics.html
// for more of what you can do here.
import { Sequelize, DataTypes, Model } from 'sequelize';
import { Application } from '../declarations';
import { HookReturn } from 'sequelize/types/hooks';
import { Equipos } from './equipos.model';

export class DetallesEquipos extends Model {
  public logo!: string;
  public portada!: string;
  public descripcion!: string;
}

export default function (app: Application): typeof Model {
  const sequelizeClient: Sequelize = app.get('sequelizeClient');
  const detallesEquipos = DetallesEquipos.init({
    logo: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    portada: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    descripcion: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    puntos: {
      type: DataTypes.NUMBER,
      allowNull: false
    }
  }, {
    sequelize: sequelizeClient,
    tableName: 'detalles_equipos',
    hooks: {
      beforeCount(options: any): HookReturn {
        options.raw = true;
      }
    }
  });

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  (detallesEquipos as any).associate = function (models: any): void {
    // Define associations here
    // See https://sequelize.org/master/manual/assocs.html
    detallesEquipos.hasOne(Equipos, { foreignKey: "detallesEquiposId", as: "equipos" });
    detallesEquipos.sync({ alter: true });
  };

  return detallesEquipos;
}
