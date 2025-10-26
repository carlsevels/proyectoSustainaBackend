// See https://sequelize.org/master/manual/model-basics.html
// for more of what you can do here.
import { Sequelize, DataTypes, Model } from 'sequelize';
import { Application } from '../declarations';
import { HookReturn } from 'sequelize/types/hooks';
import { Materiales } from './materiales.model';
import { Unidades } from './unidades.model';

export class Cantidades extends Model {
  public peso!: string;
}

export default function (app: Application): typeof Model {
  const sequelizeClient: Sequelize = app.get('sequelizeClient');
  const cantidades = Cantidades.init({
    peso: {
      type: DataTypes.DOUBLE,
      allowNull: false
    }
  }, {
    sequelize: sequelizeClient,
    tableName: 'cantidades',
    hooks: {
      beforeCount(options: any): HookReturn {
        options.raw = true;
      }
    }
  });

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  (cantidades as any).associate = function (models: any): void {
    // Define associations here
    // See https://sequelize.org/master/manual/assocs.html
    cantidades.hasOne(Materiales, { foreignKey: "cantidadId", as: "material" });
    cantidades.belongsTo(Unidades, {foreignKey: "unidadId", as: "unidad"})
    cantidades.sync({ alter: true });
  };

  return cantidades;
}
