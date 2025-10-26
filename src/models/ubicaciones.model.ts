// See https://sequelize.org/master/manual/model-basics.html
// for more of what you can do here.
import { Sequelize, DataTypes, Model } from 'sequelize';
import { Application } from '../declarations';
import { HookReturn } from 'sequelize/types/hooks';
import { Direcciones } from './direcciones.model';

export class Ubicaciones extends Model {
  public latitud!: string;
  public longitud!: string;
}

export default function (app: Application): typeof Model {
  const sequelizeClient: Sequelize = app.get('sequelizeClient');
  const ubicaciones = Ubicaciones.init({
    latitud: {
      type: DataTypes.DOUBLE,
      allowNull: false
    },
    longitud: {
      type: DataTypes.DOUBLE,
      allowNull: false
    }
  }, {
    sequelize: sequelizeClient,
    tableName: 'ubicaciones',
    hooks: {
      beforeCount(options: any): HookReturn {
        options.raw = true;
      }
    }
  });

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  (ubicaciones as any).associate = function (models: any): void {
    // Define associations here
    // See https://sequelize.org/master/manual/assocs.html
    ubicaciones.hasOne(Direcciones, { foreignKey: "ubicacionId", as: "direccion" });
    ubicaciones.sync({ alter: true });
  };

  return ubicaciones;
}
