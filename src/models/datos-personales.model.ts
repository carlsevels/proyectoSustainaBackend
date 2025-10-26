// See https://sequelize.org/master/manual/model-basics.html
// for more of what you can do here.
import { Sequelize, DataTypes, Model } from 'sequelize';
import { Application } from '../declarations';
import { HookReturn } from 'sequelize/types/hooks';
import { Users } from './users.model';
import { Direcciones } from './direcciones.model';

export class DatosPersonales extends Model {
  public nombre!: string;
  public apellidoPaterno!: string;
  public apellidoMaterno!: string;
  public photo?: string;
}

export default function (app: Application): typeof Model {
  const sequelizeClient: Sequelize = app.get('sequelizeClient');
  const datosPersonales = DatosPersonales.init({
    nombre: {
      type: DataTypes.STRING,
      allowNull: false
    },
    apellidoPaterno: {
      type: DataTypes.STRING,
      allowNull: false
    },
    apellidoMaterno: {
      type: DataTypes.STRING,
      allowNull: true
    },
    photo: {
      type: DataTypes.STRING,
      allowNull: true
    }
  }, {
    sequelize: sequelizeClient,
    tableName: 'datos_personales',
    hooks: {
      beforeCount(options: any): HookReturn {
        options.raw = true;
      }
    }
  });

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  (datosPersonales as any).associate = function (models: any): void {
    // Define associations here
    // See https://sequelize.org/master/manual/assocs.html
    datosPersonales.hasOne(Users, { foreignKey: "datosPersonalesId", as: "users" });

    datosPersonales.belongsTo(Direcciones, { foreignKey: "direccionId", as: "direccion" })
    datosPersonales.sync({ alter: true });
  };

  return datosPersonales;
}
