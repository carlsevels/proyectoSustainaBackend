// See https://sequelize.org/master/manual/model-basics.html
// for more of what you can do here.
import { Sequelize, DataTypes, Model } from 'sequelize';
import { Application } from '../declarations';
import { HookReturn } from 'sequelize/types/hooks';
import { Materiales } from './materiales.model';

export class Puntos extends Model {
  public cantidad!: number;
}

export default function (app: Application): typeof Model {
  const sequelizeClient: Sequelize = app.get('sequelizeClient');
  const puntos = Puntos.init({
    cantidad: {
      type: DataTypes.STRING,
      allowNull: false
    }
  }, {
    sequelize: sequelizeClient,
    tableName: 'puntos',
    hooks: {
      beforeCount(options: any): HookReturn {
        options.raw = true;
      }
    }
  });

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  (puntos as any).associate = function (models: any): void {
    // Define associations here
    // See https://sequelize.org/master/manual/assocs.html
    puntos.hasMany(Materiales, { foreignKey: "puntosId", as: "materiales" })
    puntos.sync({alter: true});
  };

  return puntos;
}
