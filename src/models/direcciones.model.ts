// See https://sequelize.org/master/manual/model-basics.html
// for more of what you can do here.
import { Sequelize, DataTypes, Model } from 'sequelize';
import { Application } from '../declarations';
import { HookReturn } from 'sequelize/types/hooks';
import { DatosPersonales } from './datos-personales.model';
import { Ubicaciones } from './ubicaciones.model';

export class Direcciones extends Model {
  public calle!: string;
  public colonia!: string;
  public codigoPostal!: number;
  public municipio!: string;
  public estado!: string;
  public pais!: string;
}

export default function (app: Application): typeof Model {
  const sequelizeClient: Sequelize = app.get('sequelizeClient');
  const direcciones = Direcciones.init({
    calle: {
      type: DataTypes.STRING,
      allowNull: false
    },
    colonia: {
      type: DataTypes.STRING,
      allowNull: false
    },
    codigoPostal: {
      type: DataTypes.STRING,
      allowNull: false
    },
    municipio: {
      type: DataTypes.STRING,
      allowNull: false
    },
    estado: {
      type: DataTypes.STRING,
      allowNull: false
    },
    pais: {
      type: DataTypes.STRING,
      allowNull: false
    },
  }, {
    sequelize: sequelizeClient,
    tableName: 'direcciones',
    hooks: {
      beforeCount(options: any): HookReturn {
        options.raw = true;
      }
    }
  });

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  (direcciones as any).associate = function (models: any): void {
    // Define associations here
    // See https://sequelize.org/master/manual/assocs.html
    direcciones.hasOne(DatosPersonales, { foreignKey: "direccionId", as: "datosPersonales" });

    direcciones.belongsTo(Ubicaciones, {foreignKey: "ubicacionId", as: "ubicacion"})
    direcciones.sync({ alter: true });
  };

  return direcciones;
}
